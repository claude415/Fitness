import React from 'react';
import { Grid } from '@mui/material';
import { TextInput, useRecordContext, Validator } from 'react-admin';
import FileUploadInput from '@/components/FileInput';
import { useFormContext, useWatch } from 'react-hook-form';
import { useEffect } from 'react';

type GridSizeProps = {
  xs?: number;
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
};

type VideoAssetInputProps = {
  uploadSource?: string;
  urlSource?: string;
  uploadLabel?: string;
  urlLabel?: string;
  uploadPlaceholder?: string;
  urlPlaceholder?: string;
  fullWidth?: boolean;
  uploadValidate?: Validator | Validator[];
  urlValidate?: Validator | Validator[];
  disabled?: boolean;
  uploadGrid?: GridSizeProps;
  urlGrid?: GridSizeProps;
};

const VideoAssetInput: React.FC<VideoAssetInputProps> = ({
  uploadSource = 'video',
  urlSource = 'videoUrl',
  uploadLabel = 'Upload Video',
  urlLabel = 'Video URL',
  uploadPlaceholder = 'Upload video here',
  urlPlaceholder = 'Enter a video URL',
  fullWidth = true,
  uploadValidate,
  urlValidate,
  disabled,
  uploadGrid,
  urlGrid,
}: VideoAssetInputProps) => {
  const record = useRecordContext();
  const previewUrl = record ? (record as any)[urlSource] : undefined;
  const { setValue } = useFormContext();
  const uploadedSignedId = useWatch({ name: uploadSource });
  const urlValue = useWatch({ name: urlSource });

  useEffect(() => {
    if (uploadedSignedId) {
      setValue(urlSource, undefined, { shouldDirty: true, shouldValidate: true });
    }
  }, [uploadedSignedId, setValue, urlSource]);

  useEffect(() => {
    if (urlValue) {
      setValue(uploadSource, undefined, { shouldDirty: true, shouldValidate: true });
    }
  }, [urlValue, setValue, uploadSource]);

  const uploadGridProps = {
    xs: uploadGrid?.xs ?? 12,
    sm: uploadGrid?.sm,
    md: uploadGrid?.md ?? 12,
    lg: uploadGrid?.lg,
    xl: uploadGrid?.xl,
  } as const;

  const urlGridProps = {
    xs: urlGrid?.xs ?? 12,
    sm: urlGrid?.sm,
    md: urlGrid?.md ?? 12,
    lg: urlGrid?.lg,
    xl: urlGrid?.xl,
  } as const;

  return (
    <>
      <Grid item {...uploadGridProps}>
        <FileUploadInput
          source={uploadSource}
          label={uploadLabel}
          placeholder={uploadPlaceholder}
          fullWidth={fullWidth}
          type="video"
          validate={uploadValidate}
          disabled={disabled}
          previewUrl={previewUrl}
        />
      </Grid>
      <Grid item {...urlGridProps}>
        <TextInput
          source={urlSource}
          label={urlLabel}
          placeholder={urlPlaceholder}
          fullWidth={fullWidth}
          validate={urlValidate}
          disabled={disabled}
        />
      </Grid>
    </>
  );
};

export default VideoAssetInput;


