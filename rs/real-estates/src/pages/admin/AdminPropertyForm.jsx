
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';

import PageHeader from '../../components/dashboard/PageHeader';
import Field from '../../components/common/Field';
import Button from '../../components/common/Button';
import FormMessage from '../../components/common/FormMessage';
import Skeleton from '../../components/common/Skeleton';
import { ErrorState } from '../../components/common/StateViews';
import LocationPicker from '../../components/maps/LocationPicker';

import useForm from '../../hooks/useForm';
import useFetch from '../../hooks/useFetch';
import usePageTitle from '../../hooks/usePageTitle';

import {
  createProperty,
  getProperty,
  updateProperty,
} from '../../api/propertyApi';

import { getProjects } from '../../api/projectApi';
import { PROPERTY_TYPES } from '../../content/site';
import { required } from '../../utils/validators';

const API_URL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
).replace(/\/$/, '');

const EMPTY = {
  title: '',
  description: '',
  listingType: 'sale',
  propertyType: 'apartment',
  price: '',
  currency: 'USD',
  city: '',
  area: '',
  address: '',
  country: '',
  latitude: '',
  longitude: '',
  bedrooms: '',
  bathrooms: '',
  areaSqft: '',
  parking: '',
  yearBuilt: '',
  images: '',
  amenities: '',
  specifications: '',
  featured: false,
  status: 'available',
  project: '',
};

const lines = (text) =>
  text.split(/\n+/).map((line) => line.trim()).filter(Boolean);

const isUrl = (value) => {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

const num = (value) => (value === '' ? undefined : Number(value));

function toForm(p) {
  return {
    ...EMPTY,

    title: p.title ?? '',
    description: p.description ?? '',
    listingType: p.listingType ?? 'sale',
    propertyType: p.propertyType ?? 'apartment',

    price: p.price ?? '',
    currency: p.currency ?? 'USD',

    city: p.location?.city ?? '',
    area: p.location?.area ?? '',
    address: p.location?.address ?? '',
    country: p.location?.country ?? '',

    latitude: p.location?.coordinates?.lat ?? '',
    longitude: p.location?.coordinates?.lng ?? '',

    bedrooms: p.bedrooms ?? '',
    bathrooms: p.bathrooms ?? '',
    areaSqft: p.areaSqft ?? '',
    parking: p.parking ?? '',
    yearBuilt: p.yearBuilt ?? '',

    images: (p.images ?? []).map((i) => i.url).join('\n'),

    amenities: (p.amenities ?? []).join(', '),

    specifications: (p.specifications ?? [])
      .map((s) => `${s.label}: ${s.value}`)
      .join('\n'),

    featured: Boolean(p.featured),
    status: p.status ?? 'available',
    project: p.project?._id ?? p.project ?? '',
  };
}

function toPayload(v, coordinates) {
  const location = {
    city: v.city.trim(),
    area: v.area.trim(),
    address: v.address.trim(),
    country: v.country.trim(),
  };

  if (
    coordinates &&
    Number.isFinite(coordinates.lat) &&
    Number.isFinite(coordinates.lng)
  ) {
    location.coordinates = {
      lat: coordinates.lat,
      lng: coordinates.lng,
    };
  }

  return {
    title: v.title.trim(),
    description: v.description.trim(),

    listingType: v.listingType,
    propertyType: v.propertyType,

    price: Number(v.price),
    currency: v.currency.trim().toUpperCase(),

    location,

    bedrooms: num(v.bedrooms),
    bathrooms: num(v.bathrooms),
    areaSqft: num(v.areaSqft),
    parking: num(v.parking),
    yearBuilt: num(v.yearBuilt),

    images: lines(v.images).map((url) => ({ url })),

    amenities: v.amenities
      .split(',')
      .map((a) => a.trim())
      .filter(Boolean),

    specifications: lines(v.specifications).map((line) => {
      const [label, ...rest] = line.split(':');

      return {
        label: label.trim(),
        value: rest.join(':').trim(),
      };
    }),

    featured: v.featured,
    status: v.status,
    project: v.project || undefined,
  };
}

function validate(v, selectedCount = 0) {
  const nonNegative = (value, label) =>
    value !== '' &&
    (Number.isNaN(Number(value)) || Number(value) < 0)
      ? `${label} must be zero or more.`
      : '';

  const urls = lines(v.images);

  return {
    title: required(v.title, 'Enter a title.'),

    description:
      v.description.trim().length < 30
        ? 'Write at least 30 characters.'
        : '',

    price:
      !v.price || Number(v.price) <= 0
        ? 'Enter a price above zero.'
        : '',

    currency: /^[A-Za-z]{3}$/.test(v.currency.trim())
      ? ''
      : 'Use a 3-letter code, like USD.',

    city: required(v.city, 'Enter the city.'),

    bedrooms: nonNegative(v.bedrooms, 'Bedrooms'),
    bathrooms: nonNegative(v.bathrooms, 'Bathrooms'),
    areaSqft: nonNegative(v.areaSqft, 'Area'),

    images:
      urls.length + selectedCount === 0
        ? 'Upload at least one property image.'
        : urls.some((u) => !isUrl(u))
          ? 'An existing image URL is invalid.'
          : '',

    specifications: lines(v.specifications).some(
      (l) => !l.includes(':')
    )
      ? 'Write each specification as Label: Value.'
      : '',
  };
}

function PropertyFormInner({ id, initial }) {
  const navigate = useNavigate();

  const projects = useFetch(
    (signal) => getProjects({ limit: 100 }, signal),
    []
  );

  const [selectedImages, setSelectedImages] = useState([]);
  const [uploadingImages, setUploadingImages] = useState(false);

  // Load existing coordinates when editing a property
  const [mapCoordinates, setMapCoordinates] = useState(() => {
    const lat = Number(initial.latitude);
    const lng = Number(initial.longitude);

    return initial.latitude !== '' &&
      initial.longitude !== '' &&
      Number.isFinite(lat) &&
      Number.isFinite(lng)
      ? { lat, lng }
      : null;
  });

  // Receive coordinates from the map
  const handleLocationSelect = (location) => {
    setMapCoordinates({
      lat: location.lat,
      lng: location.lng,
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files || []);

    const remainingSlots = 10 - selectedImages.length;

    const validFiles = files.filter((file) => {
      const validType = [
        'image/jpeg',
        'image/png',
        'image/webp',
      ].includes(file.type);

      return validType && file.size <= 5 * 1024 * 1024;
    });

    if (validFiles.length !== files.length) {
      alert('Only JPG, PNG and WEBP images up to 5 MB are allowed.');
    }

    if (validFiles.length > remainingSlots) {
      alert('You can upload a maximum of 10 new images.');
    }

    const filesToAdd = validFiles.slice(0, remainingSlots);

    const newImages = filesToAdd.map((file) => ({
      file,
      url: URL.createObjectURL(file),
      name: file.name,
    }));

    setSelectedImages((prev) => [...prev, ...newImages]);

    e.target.value = '';
  };

  const removeImage = (index) => {
    setSelectedImages((prev) => {
      const image = prev[index];

      if (image) {
        URL.revokeObjectURL(image.url);
      }

      return prev.filter((_, i) => i !== index);
    });
  };

  const uploadPropertyImages = async () => {
    if (selectedImages.length === 0) {
      return [];
    }

    const formData = new FormData();

    selectedImages.forEach((image) => {
      formData.append('images', image.file);
    });

    setUploadingImages(true);

    try {
      const response = await fetch(
        `${API_URL}/upload/property-image`,
        {
          method: 'POST',
          body: formData,
          credentials: 'include',
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || 'Property image upload failed.'
        );
      }

      if (
        !Array.isArray(data.images) ||
        data.images.length !== selectedImages.length
      ) {
        throw new Error('Some property images were not uploaded.');
      }

      return data.images;
    } finally {
      setUploadingImages(false);
    }
  };

  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    submitting,
    formError,
  } = useForm({
    initialValues: initial,

    validate: (v) => validate(v, selectedImages.length),

    onSubmit: async (v) => {
      const uploadedUrls = await uploadPropertyImages();

      const allImageUrls = [
        ...lines(v.images),
        ...uploadedUrls,
      ];

      const payload = toPayload(
        {
          ...v,
          images: allImageUrls.join('\n'),
        },
        mapCoordinates
      );

      if (id) {
        await updateProperty(id, payload);
      } else {
        await createProperty(payload);
      }

      selectedImages.forEach((image) => {
        URL.revokeObjectURL(image.url);
      });

      navigate('/admin/properties');
    },
  });

  const bind = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    error: errors[name],
  });

  const existingImages = lines(values.images);

  const fullAddress = [
    values.address,
    values.area,
    values.city,
    values.country,
  ]
    .filter(Boolean)
    .join(', ');

  const initialPosition = mapCoordinates
    ? [mapCoordinates.lat, mapCoordinates.lng]
    : undefined;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="max-w-3xl space-y-12"
    >
      <FormMessage>{formError}</FormMessage>

      {/* BASICS */}
      <fieldset className="space-y-5">
        <legend className="mb-2 text-3xl">Basics</legend>

        <Field label="Title" {...bind('title')} />

        <Field
          as="textarea"
          rows={6}
          label="Description"
          {...bind('description')}
          hint="Separate paragraphs with a blank line."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            as="select"
            label="Listing type"
            {...bind('listingType')}
          >
            <option value="sale">For sale</option>
            <option value="rent">For rent</option>
          </Field>

          <Field
            as="select"
            label="Property type"
            {...bind('propertyType')}
          >
            {PROPERTY_TYPES.map((t) => (
              <option key={t.value} value={t.value}>
                {t.label}
              </option>
            ))}
          </Field>

          <Field label="Price" type="number" min="0" {...bind('price')} />

          <Field label="Currency" maxLength={3} {...bind('currency')} />

          <Field as="select" label="Status" {...bind('status')}>
            <option value="available">Available</option>
            <option value="sold">Sold</option>
            <option value="rented">Rented</option>
            <option value="draft">Draft (hidden)</option>
          </Field>

          <Field
            as="select"
            label="Development (optional)"
            {...bind('project')}
          >
            <option value="">None</option>

            {(projects.data ?? []).map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </Field>
        </div>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            name="featured"
            checked={values.featured}
            onChange={handleChange}
            className="h-4 w-4 accent-[#7D6430]"
          />

          Show in featured properties on the home page
        </label>
      </fieldset>

      {/* LOCATION */}
      <fieldset className="space-y-5">
        <legend className="mb-2 text-3xl">Location</legend>

        <div className="grid gap-5 sm:grid-cols-2">
          <Field label="City" {...bind('city')} />
          <Field label="Area or neighbourhood" {...bind('area')} />
          <Field label="Country" {...bind('country')} />
          <Field label="Street address" {...bind('address')} />
        </div>

        {/* MAP INTEGRATION */}
        <LocationPicker
          address={fullAddress}
          initialPosition={initialPosition}
          onLocationSelect={handleLocationSelect}
        />

        {mapCoordinates && (
          <p className="text-sm text-green-700">
            Property map coordinates selected successfully.
          </p>
        )}
      </fieldset>

      {/* DETAILS */}
      <fieldset className="space-y-5">
        <legend className="mb-2 text-3xl">Details</legend>

        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="Bedrooms" type="number" min="0" {...bind('bedrooms')} />
          <Field label="Bathrooms" type="number" min="0" {...bind('bathrooms')} />
          <Field label="Area (sq ft)" type="number" min="0" {...bind('areaSqft')} />
          <Field label="Parking spaces" type="number" min="0" {...bind('parking')} />
          <Field label="Year built" type="number" min="1800" {...bind('yearBuilt')} />
        </div>

        <Field
          as="textarea"
          rows={5}
          label="Specifications"
          {...bind('specifications')}
          hint="One per line, written as Label: Value. For example, Floor: 42."
        />

        <Field
          label="Amenities"
          {...bind('amenities')}
          hint="Separate with commas. For example, Private pool, Gym, Concierge."
        />
      </fieldset>

      {/* PROPERTY IMAGE UPLOAD */}
      <fieldset className="space-y-5">
        <legend className="mb-2 text-3xl">Images</legend>

        <div className="space-y-4">
          <label className="block text-sm font-medium">
            Upload Property Images
          </label>

          <div className="rounded-xl border-2 border-dashed border-gray-300 p-6 text-center sm:p-8">
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              onChange={handleImageChange}
              disabled={selectedImages.length >= 10}
              className="block w-full cursor-pointer text-sm"
            />

            <p className="mt-3 text-sm text-gray-500">
              Choose multiple property images from your computer.
            </p>

            <p className="mt-1 text-xs text-gray-400">
              JPG, PNG, WEBP · Maximum 5 MB each · Up to 10 new images
            </p>
          </div>

          {/* EXISTING IMAGES */}
          {existingImages.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium">
                Existing property images
              </h3>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {existingImages.map((url, index) => (
                  <div
                    key={`${url}-${index}`}
                    className="overflow-hidden rounded-xl border"
                  >
                    <img
                      src={url}
                      alt={`Existing property ${index + 1}`}
                      className="h-36 w-full object-cover"
                    />

                    {index === 0 && (
                      <div className="bg-[#7D6430] px-2 py-2 text-center text-xs text-white">
                        Current cover
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* NEW IMAGE PREVIEWS */}
          {selectedImages.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-medium">
                New images ({selectedImages.length})
              </h3>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {selectedImages.map((image, index) => (
                  <div
                    key={`${image.name}-${index}`}
                    className="overflow-hidden rounded-xl border"
                  >
                    <div className="relative">
                      <img
                        src={image.url}
                        alt={image.name}
                        className="h-36 w-full object-cover"
                      />

                      {existingImages.length === 0 && index === 0 && (
                        <span className="absolute left-2 top-2 rounded bg-black px-2 py-1 text-xs text-white">
                          Cover image
                        </span>
                      )}
                    </div>

                    <div className="space-y-2 p-2">
                      <p className="truncate text-xs text-gray-500">
                        {image.name}
                      </p>

                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="w-full rounded-md bg-red-600 px-3 py-2 text-sm text-white hover:bg-red-700"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {errors.images && (
            <p className="text-sm text-red-600">
              {errors.images}
            </p>
          )}

          <p className="text-sm text-gray-500">
            Existing images are retained. New images will be uploaded
            to Cloudinary when you save the property.
          </p>
        </div>
      </fieldset>

      {/* ACTION BUTTONS */}
      <div className="flex flex-wrap gap-3">
        <Button
          type="submit"
          size="lg"
          loading={submitting || uploadingImages}
          disabled={submitting || uploadingImages}
        >
          {uploadingImages
            ? 'Uploading images...'
            : submitting
              ? 'Saving property...'
              : id
                ? 'Save changes'
                : 'Add property'}
        </Button>

        <Button
          as={Link}
          to="/admin/properties"
          variant="outline"
          size="lg"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

// ADMIN PROPERTY PAGE
export default function AdminPropertyForm() {
  const { id } = useParams();

  usePageTitle(id ? 'Edit property' : 'Add property');

  const {
    data,
    loading,
    error,
    refetch,
  } = useFetch(
    (signal) =>
      id
        ? getProperty(id, signal)
        : Promise.resolve({ data: null }),
    [id]
  );

  return (
    <>
      <PageHeader title={id ? 'Edit property' : 'Add property'} />

      {loading && (
        <div role="status" aria-label="Loading">
          <Skeleton className="h-96 w-full max-w-3xl" />
        </div>
      )}

      {!loading && error && (
        <ErrorState message={error} onRetry={refetch} />
      )}

      {!loading && !error && (
        <PropertyFormInner
          id={id}
          initial={data ? toForm(data) : EMPTY}
        />
      )}
    </>
  );
}

