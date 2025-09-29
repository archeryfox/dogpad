import React from 'react';
import {
  Card as MuiCard,
  CardContent,
  CardHeader,
  CardActions,
  Typography,
  CardProps as MuiCardProps,
  Box
} from '@mui/material';
import { motion } from 'framer-motion';

export interface CardProps extends Omit<MuiCardProps, 'title'> {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  actions?: React.ReactNode;
  animated?: boolean;
  hoverable?: boolean;
}

const Card: React.FC<CardProps> = ({
  title,
  subtitle,
  children,
  actions,
  animated = true,
  hoverable = false,
  sx,
  ...props
}) => {
  const cardContent = (
    <MuiCard
      elevation={2}
      sx={{
        borderRadius: 3,
        overflow: 'hidden',
        background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
        border: '1px solid rgba(0, 0, 0, 0.05)',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        ...(hoverable && {
          '&:hover': {
            transform: 'translateY(-8px)',
            boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
            border: '1px solid rgba(25, 118, 210, 0.2)',
          },
        }),
        ...sx,
      }}
      {...props}
    >
      {(title || subtitle) && (
        <CardHeader
          sx={{
            pb: 1,
            background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
            '& .MuiCardHeader-title': {
              fontWeight: 600,
              fontSize: '1.25rem',
              color: 'text.primary',
            },
            '& .MuiCardHeader-subheader': {
              fontSize: '0.875rem',
              color: 'text.secondary',
              mt: 0.5,
            },
          }}
          title={title && <Typography variant="h6">{title}</Typography>}
          subheader={subtitle && <Typography variant="body2" color="text.secondary">{subtitle}</Typography>}
        />
      )}
      
      <CardContent
        sx={{
          p: 3,
          '&:last-child': {
            pb: actions ? 2 : 3,
          },
        }}
      >
        {children}
      </CardContent>
      
      {actions && (
        <CardActions
          sx={{
            p: 2,
            pt: 0,
            gap: 1,
            justifyContent: 'flex-end',
            background: 'rgba(0, 0, 0, 0.02)',
          }}
        >
          {actions}
        </CardActions>
      )}
    </MuiCard>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ 
          duration: 0.4,
          ease: [0.4, 0, 0.2, 1]
        }}
      >
        {cardContent}
      </motion.div>
    );
  }

  return cardContent;
};

export default Card;
