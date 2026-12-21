
import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../../components/dashboard/PageHeader';
import Field from '../../components/common/Field';
import Button from '../../components/common/Button';
import FormMessage from '../../components/common/FormMessage';
import Skeleton from '../../components/common/Skeleton';
import { ErrorState } from '../../components/common/StateViews';
import useForm from '../../hooks/useForm';
import useFetch from '../../hooks/useFetch';
import usePageTitle from '../../hooks/usePageTitle';
import {
  createProject,
  getProject,
  updateProject,
  uploadProjectImages,
} from '../../api/projectApi';
import { required } from '../../utils/validators';

const EMPTY = {
  name: '', tagline: '', description: '', status: 'upcoming', city: '', area: '', country: '',
  heroImage: '', gallery: '', startingPrice: '', currency: 'USD', completionDate: '', progress: '', unitTypes: '', amenities: '',
};

const lines = (text) => text.split(/\n+/).map((l) => l.trim()).filter(Boolean);
const list = (text) => text.split(',').map((t) => t.trim()).filter(Boolean);
const isUrl = (value) => {
  try {
    return ['http:', 'https:'].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

function toForm(p) {
  return {
    ...EMPTY,
    name: p.name ?? '',
    tagline: p.tagline ?? '',
    description: p.description ?? '',
    status: p.status ?? 'upcoming',
    city: p.location?.city ?? '',
    area: p.location?.area ?? '',
    country: p.location?.country ?? '',
    heroImage: p.heroImage ?? '',
    gallery: (p.gallery ?? []).map((g) => g.url).join('\n'),
    startingPrice: p.startingPrice ?? '',
    currency: p.currency ?? 'USD',
    completionDate: p.completionDate ? p.completionDate.slice(0, 10) : '',
    progress: p.progress ?? '',
    unitTypes: (p.unitTypes ?? []).join(', '),
    amenities: (p.amenities ?? []).join(', '),
  };
}

function toPayload(v) {
  return {
    name: v.name.trim(),
    tagline: v.tagline.trim(),
    description: v.description.trim(),
    status: v.status,
    location: {
      city: v.city.trim(),
      area: v.area.trim(),
      country: v.country.trim(),
    },
    heroImage: v.heroImage.trim(),
    gallery: lines(v.gallery).map((url) => ({ url })),
    startingPrice: v.startingPrice === '' ? undefined : Number(v.startingPrice),
    currency: v.currency.trim().toUpperCase(),
    completionDate: v.completionDate || undefined,
    progress: v.progress === '' ? undefined : Number(v.progress),
    unitTypes: list(v.unitTypes),
    amenities: list(v.amenities),
  };
}

function validate(v) {
  return {
    name: required(v.name, 'Enter the project name.'),
    description: v.description.trim().length < 30 ? 'Write at least 30 characters.' : '',
    city: required(v.city, 'Enter the city.'),
    heroImage: !v.heroImage.trim()
      ? 'Add a cover image.'
      : !isUrl(v.heroImage.trim())
        ? 'Enter a valid image URL.'
        : '',
    gallery: lines(v.gallery).some((u) => !isUrl(u))
      ? 'Each gallery image must have a valid URL.'
      : '',
    startingPrice: v.startingPrice !== '' && Number(v.startingPrice) < 0
      ? 'Price cannot be negative.'
      : '',
    progress: v.progress !== '' && (Number(v.progress) < 0 || Number(v.progress) > 100)
      ? 'Enter a number from 0 to 100.'
      : '',
  };
}

function ProjectFormInner({ id, initial }) {
  const navigate = useNavigate();

  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    submitting,
    formError,
  } = useForm({
    initialValues: initial,
    validate,
    onSubmit: async (v) => {
      const payload = toPayload(v);

      if (id) await updateProject(id, payload);
      else await createProject(payload);

      navigate('/admin/projects');
    },
  });

  const bind = (name) => ({
    name,
    value: values[name],
    onChange: handleChange,
    error: errors[name],
  });

  // Upload images to Cloudinary
  const handleImageUpload = async (event, fieldName, multiple = false) => {
    const files = Array.from(event.target.files || []);

    if (!files.length) return;

    // Validate image types and sizes
    const validTypes = ['image/jpeg', 'image/png', 'image/webp'];

    const invalidFile = files.find(
      (file) => !validTypes.includes(file.type)
    );

    if (invalidFile) {
      setUploadError('Only JPG, PNG and WEBP images are allowed.');
      event.target.value = '';
      return;
    }

    setUploadError('');

    try {
      setUploading(true);

      const result = await uploadProjectImages(files);
      const uploadedUrls = result.images || [];

      if (!uploadedUrls.length) {
        throw new Error('No images were returned from the server.');
      }

      const currentUrls = multiple
        ? lines(values[fieldName])
        : [];

      const newUrls = [...currentUrls, ...uploadedUrls];

      handleChange({
        target: {
          name: fieldName,
          value: multiple
            ? newUrls.join('\n')
            : uploadedUrls[0],
        },
      });
    } catch (error) {
      console.error('Image upload failed:', error);
      setUploadError(
        error.response?.data?.message ||
        error.message ||
        'Image upload failed.'
      );
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  };

  // Remove gallery image
  const removeGalleryImage = (index) => {
    const images = lines(values.gallery);
    images.splice(index, 1);

    handleChange({
      target: {
        name: 'gallery',
        value: images.join('\n'),
      },
    });
  };

  // Remove cover image
  const removeCoverImage = () => {
    handleChange({
      target: {
        name: 'heroImage',
        value: '',
      },
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="max-w-3xl space-y-12"
    >
      <FormMessage>{formError}</FormMessage>

      {uploadError && (
        <div
          role="alert"
          className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-600"
        >
          {uploadError}
        </div>
      )}

      <fieldset className="space-y-5">
        <legend className="mb-2 text-3xl">Basics</legend>

        <Field label="Project name" {...bind('name')} />

        <Field
          label="Tagline"
          {...bind('tagline')}
          hint="One short sentence shown on project cards."
        />

        <Field
          as="textarea"
          rows={6}
          label="Description"
          {...bind('description')}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <Field as="select" label="Status" {...bind('status')}>
            <option value="upcoming">Upcoming</option>
            <option value="ongoing">Ongoing</option>
            <option value="completed">Completed</option>
          </Field>

          <Field
            label="Handover date"
            type="date"
            {...bind('completionDate')}
          />

          <Field
            label="Starting price"
            type="number"
            min="0"
            {...bind('startingPrice')}
          />

          <Field
            label="Currency"
            maxLength={3}
            {...bind('currency')}
          />

          <Field
            label="Construction progress (%)"
            type="number"
            min="0"
            max="100"
            {...bind('progress')}
          />
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-2 text-3xl">Location</legend>

        <div className="grid gap-5 sm:grid-cols-3">
          <Field label="City" {...bind('city')} />
          <Field label="Area" {...bind('area')} />
          <Field label="Country" {...bind('country')} />
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="mb-2 text-3xl">Content</legend>

        {/* Cover image upload */}
        <div className="space-y-3">
          <Field
            label="Cover image URL"
            {...bind('heroImage')}
          />

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700">
            {uploading ? 'Uploading...' : 'Upload Cover Image'}

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="hidden"
              disabled={uploading}
              onChange={(e) =>
                handleImageUpload(e, 'heroImage')
              }
            />
          </label>

          {values.heroImage && (
            <div className="relative w-full max-w-md">
              <img
                src={values.heroImage}
                alt="Project cover"
                className="h-52 w-full rounded-xl border object-cover"
              />

              <button
                type="button"
                onClick={removeCoverImage}
                disabled={uploading}
                className="absolute right-2 top-2 rounded-lg bg-red-600 px-3 py-2 text-xs font-medium text-white hover:bg-red-700"
              >
                Remove
              </button>
            </div>
          )}
        </div>

        {/* Gallery image upload */}
        <div className="space-y-3">
          <Field
            as="textarea"
            rows={4}
            label="Gallery image URLs"
            {...bind('gallery')}
            hint="One URL per line."
          />

          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700">
            {uploading ? 'Uploading...' : 'Upload Gallery Images'}

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              multiple
              className="hidden"
              disabled={uploading}
              onChange={(e) =>
                handleImageUpload(e, 'gallery', true)
              }
            />
          </label>

          {lines(values.gallery).length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {lines(values.gallery).map((url, index) => (
                <div
                  key={`${url}-${index}`}
                  className="group relative"
                >
                  <img
                    src={url}
                    alt={`Gallery image ${index + 1}`}
                    className="h-32 w-full rounded-xl border object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => removeGalleryImage(index)}
                    disabled={uploading}
                    className="absolute right-2 top-2 rounded-md bg-red-600 px-2 py-1 text-xs text-white opacity-100 transition hover:bg-red-700"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <Field
          label="Residence types"
          {...bind('unitTypes')}
          hint="Separate with commas. For example, 1 bedroom, 2 bedroom, Penthouse."
        />

        <Field
          label="Amenities"
          {...bind('amenities')}
          hint="Separate with commas."
        />
      </fieldset>

      <div className="flex gap-3">
        <Button
          type="submit"
          size="lg"
          loading={submitting || uploading}
          disabled={uploading}
        >
          {id ? 'Save changes' : 'Add project'}
        </Button>

        <Button
          as={Link}
          to="/admin/projects"
          variant="outline"
          size="lg"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

export default function AdminProjectForm() {
  const { id } = useParams();

  usePageTitle(id ? 'Edit project' : 'Add project');

  const {
    data,
    loading,
    error,
    refetch,
  } = useFetch(
    (signal) =>
      id
        ? getProject(id, signal)
        : Promise.resolve({ data: null }),
    [id]
  );

  return (
    <>
      <PageHeader title={id ? 'Edit project' : 'Add project'} />

      {loading && (
        <div role="status" aria-label="Loading">
          <Skeleton className="h-96 w-full max-w-3xl" />
        </div>
      )}

      {!loading && error && (
        <ErrorState message={error} onRetry={refetch} />
      )}

      {!loading && !error && (
        <ProjectFormInner
          id={id}
          initial={data ? toForm(data) : EMPTY}
        />
      )}
    </>
  );
}
