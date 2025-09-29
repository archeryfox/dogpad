import React from 'react';
import { TextField, TextFieldProps, InputAdornment } from '@mui/material';

export interface InputProps extends Omit<TextFieldProps, 'error'> {
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Input: React.FC<InputProps> = ({
  label,
  error,
  helperText,
  leftIcon,
  rightIcon,
  sx,
  ...props
}) => {
  return (
    <TextField
      label={label}
      error={!!error}
      helperText={error || helperText}
      fullWidth
      variant="outlined"
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: 2,
          backgroundColor: 'background.paper',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: 'primary.main',
              borderWidth: 2,
            },
          },
          '&.Mui-focused': {
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: 'primary.main',
              borderWidth: 2,
            },
          },
          '&.Mui-error': {
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: 'error.main',
              borderWidth: 2,
            },
          },
        },
        '& .MuiInputLabel-root': {
          fontWeight: 500,
          '&.Mui-focused': {
            color: 'primary.main',
          },
        },
        '& .MuiFormHelperText-root': {
          fontSize: '0.875rem',
          marginTop: 1,
        },
        ...sx,
      }}
      InputProps={{
        startAdornment: leftIcon ? (
          <InputAdornment position="start">
            {leftIcon}
          </InputAdornment>
        ) : undefined,
        endAdornment: rightIcon ? (
          <InputAdornment position="end">
            {rightIcon}
          </InputAdornment>
        ) : undefined,
      }}
      {...props}
    />
  );
};

export default Input;
