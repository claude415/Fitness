import React, { ChangeEvent, useRef, useState } from 'react';
import { InputHelperText, useInput, Validator } from 'react-admin';
import styled from '@emotion/styled'
import CustomIcon from './CustomIcon';
import { FormControl, FormHelperText, InputLabel, OutlinedInput } from '@mui/material';
import { themeArgs } from '@/themes/ThemeArgs';
import { computeChecksumMd5 } from '@/utils';

type IProps = {
  previewUrl?: string,
  source: string,
  fullWidth?: boolean,
  label?: string,
  placeholder?: string,
  multiple?: boolean,
  type?: 'image' | 'video',
  validate?: Validator | Validator[],
  disabled?: boolean,
}

const FileContainer = styled.div`
  width: 100%;
  display: flex;
  padding-top: 16px;

  > img, video {
   width: auto;
   max-height: 300px;
   display: block;
  }

`
const FileInput: React.FC<IProps> = ({ source, previewUrl, fullWidth, label, placeholder, multiple = false, type = 'image', disabled, ...rest }: IProps) => {
  const { field, isRequired, formState } = useInput({ source, ...rest });
  const [fileUrl, setFileUrl] = useState(previewUrl || '');
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files ? event.target.files[0] : null;
    if (file) {
      const formData = new FormData();
      formData.append('file', file);

      // // TODO:// wait backend api
      // Promise.resolve().then(() => {
      //   const fakeUrl = 'https://rails-template.pixelforce.com.au/rails/active_storage/blobs/redirect/eyJfcmFpbHMiOnsibWVzc2FnZSI6IkJBaHBTQT09IiwiZXhwIjpudWxsLCJwdXIiOiJibG9iX2lkIn19--2da137afdbf9e1a98afa0c4283f047c687d40ed1/logo-reversed.png'
      //   setFileUrl(fakeUrl);
      //   field.onChange(fakeUrl);
      // })
      // return

      const checkSum = await computeChecksumMd5(file)

      const args = {
        filename: file.name,
        byte_size: file.size,
        checksum: checkSum,
        content_type: file.type,
        metadata: {}
      }

      type ICustomHeader = 'access-token' | 'token-type' | 'client' | 'expiry' | 'uid';
				// eslint-disable-next-line no-unused-vars
				let authInfo: { [prop in ICustomHeader]: string } = {
					'access-token': '',
					'token-type': '',
					client: '',
					expiry: '',
					uid: '',
				}

				try {
					authInfo = JSON.parse(localStorage.getItem('user') as string).headers
				} catch(e) {
					// do nothing
				}

      fetch('/admin/api/file_uploader', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...authInfo
        },
        body: JSON.stringify(args),
      })
      .then(response => response.json())
      .then(data => {
        const { direct_upload: { url, headers }, blob_signed_id } = data
        fetch(url, {
          method: 'PUT',
          headers: {
            ...headers
            // 'Content-Type': headers['Content-Type'],
            // 'Content-Disposition': headers['Content-Disposition']
          },
          body: file
        }).then(response => response.text())
        .then(result => console.log('Upload successful', result))
        .catch(error => console.error('Upload error:', error));
        
        // if (data.url) {
        //   setFileUrl(data.url);
        //   field.onChange(data.url);
        // }

        setFileUrl(URL.createObjectURL(file));
        // trigger the form event
        field.onChange(blob_signed_id);
      })
      .catch(error => {
        console.error('Upload error:', error);
      });
    }
  };

  const accept = type === 'image' ? 'images/*' : 'video/*';

  const errorInfo = formState.errors[source]
  return (
    <>
      <FormControl variant="outlined" fullWidth={fullWidth} required={isRequired} error={!!errorInfo} disabled={disabled}>
        <InputLabel htmlFor="component-outlined" disabled={disabled}>{label || source}</InputLabel>
        <OutlinedInput 
          sx={{ 
            '> input' : {
              cursor: 'pointer'
              } 
            }}
          value={field.value}
          readOnly 
          onClick={() => {
            !disabled && inputRef.current?.click() 
          }}
          endAdornment={<CustomIcon filename="FileUpload.svg" width="16px" height="16px" color={themeArgs.light.brandTertiary}/>}
          placeholder={placeholder}
          className='file-input'
        />
        {
          !!errorInfo && errorInfo.message && <FormHelperText error={true}>{<InputHelperText helperText="Click to upload" error={errorInfo?.message} touched/>}</FormHelperText>
        }
        
      </FormControl>
      <input
        type="file"
        style={{ display: 'none' }}
        ref={inputRef}
        onChange={handleFileChange}
        accept={accept || 'image/*'}
        multiple={multiple}
      />
      
      {
        fileUrl && <FileContainer>
          {
            type === 'image' ? (<img src={fileUrl} alt="Preview" />) : (<video src={fileUrl} controls autoPlay loop muted />)
          }
          
        </FileContainer>
      }
    </>
  );
};

export default FileInput;