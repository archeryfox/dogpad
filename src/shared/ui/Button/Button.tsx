import React from 'react';
import { Button as MuiButton, ButtonProps as MuiButtonProps, CircularProgress } from '@mui/material';
import { motion } from 'framer-motion';

export interface ButtonProps extends Omit<MuiButtonProps, 'variant' | 'size'> {
  variant?: 'primary' | 'secondary' | 'danger' | 'success' | 'warning' | 'contained' | 'outlined';
  size?: 'small' | 'medium' | 'large' | 'sm' | 'md' | 'lg';
  loading?: boolean;
  animated?: boolean;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'medium',
  loading = false,
  animated = true,
  children,
  disabled,
  sx,
  ...props
}) => {
  const getMuiVariant = (variant: string): 'text' | 'outlined' | 'contained' => {
    switch (variant) {
      case 'primary':
      case 'success':
      case 'warning':
      case 'danger':
      case 'contained':
        return 'contained';
      case 'secondary':
      case 'outlined':
        return 'outlined';
      default:
        return 'contained';
    }
  };

  const getMuiColor = (variant: string): 'primary' | 'secondary' | 'error' | 'warning' | 'success' | 'info' => {
    switch (variant) {
      case 'primary':
        return 'primary';
      case 'secondary':
        return 'secondary';
      case 'success':
        return 'success';
      case 'warning':
        return 'warning';
      case 'danger':
        return 'error';
      default:
        return 'primary';
    }
  };

  const getMuiSize = (size: string): 'small' | 'medium' | 'large' => {
    switch (size) {
      case 'sm':
      case 'small':
        return 'small';
      case 'lg':
      case 'large':
        return 'large';
      default:
        return 'medium';
    }
  };

  const getCustomStyles = (variant: string, size: string) => {
    const baseStyles = {
      borderRadius: 2,
      textTransform: 'none',
      fontWeight: 600,
      boxShadow: 'none',
      '&:hover': {
        boxShadow: 2,
        transform: 'translateY(-1px)',
      },
      transition: 'all 0.2s ease-in-out',
    };

    const sizeStyles = {
      small: {
        px: 2,
        py: 1,
        fontSize: '0.875rem',
      },
      medium: {
        px: 3,
        py: 1.5,
        fontSize: '1rem',
      },
      large: {
        px: 4,
        py: 2,
        fontSize: '1.125rem',
      },
    };

    const variantStyles = {
      primary: {
        background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
        '&:hover': {
          background: 'linear-gradient(45deg, #1565c0 30%, #1976d2 90%)',
        },
      },
      secondary: {
        borderWidth: 2,
        '&:hover': {
          borderWidth: 2,
          backgroundColor: 'rgba(25, 118, 210, 0.04)',
        },
      },
      success: {
        background: 'linear-gradient(45deg, #2e7d32 30%, #4caf50 90%)',
        '&:hover': {
          background: 'linear-gradient(45deg, #1b5e20 30%, #2e7d32 90%)',
        },
      },
      warning: {
        background: 'linear-gradient(45deg, #ed6c02 30%, #ff9800 90%)',
        '&:hover': {
          background: 'linear-gradient(45deg, #e65100 30%, #ed6c02 90%)',
        },
      },
      danger: {
        background: 'linear-gradient(45deg, #d32f2f 30%, #f44336 90%)',
        '&:hover': {
          background: 'linear-gradient(45deg, #c62828 30%, #d32f2f 90%)',
        },
      },
    };

    return {
      ...baseStyles,
      ...sizeStyles[getMuiSize(size)],
      ...variantStyles[variant as keyof typeof variantStyles],
    };
  };

  const buttonContent = (
    <>
      {loading && (
        <CircularProgress
          size={getMuiSize(size) === 'small' ? 14 : 16}
          sx={{ mr: 1 }}
          color="inherit"
        />
      )}
      {children}
    </>
  );

  const buttonElement = (
    <MuiButton
      variant={getMuiVariant(variant)}
      color={getMuiColor(variant)}
      size={getMuiSize(size)}
      disabled={disabled || loading}
      sx={{
        ...getCustomStyles(variant, size),
        ...sx,
      }}
      {...props}
    >
      {buttonContent}
    </MuiButton>
  );

  if (animated) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
      >
        {buttonElement}
      </motion.div>
    );
  }

  return buttonElement;
};

export default Button;

