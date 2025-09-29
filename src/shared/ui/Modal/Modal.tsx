import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  DialogProps
} from '@mui/material';
import { Close as CloseIcon } from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

export interface ModalProps extends Omit<DialogProps, 'open' | 'onClose'> {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  actions?: React.ReactNode;
}

const modalSizes = {
  sm: 'xs',
  md: 'sm',
  lg: 'md',
  xl: 'lg',
} as const;

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true,
  closeOnOverlayClick = true,
  actions,
  ...props
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog
          open={isOpen}
          onClose={closeOnOverlayClick ? onClose : undefined}
          maxWidth={modalSizes[size]}
          fullWidth
          {...props}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {(title || showCloseButton) && (
              <DialogTitle sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                {title && (
                  <span>{title}</span>
                )}

                {showCloseButton && (
                  <IconButton
                    onClick={onClose}
                    size="small"
                    sx={{ ml: 1 }}
                  >
                    <CloseIcon />
                  </IconButton>
                )}
              </DialogTitle>
            )}

            <DialogContent>
              {children}
            </DialogContent>

            {actions && (
              <DialogActions>
                {actions}
              </DialogActions>
            )}
          </motion.div>
        </Dialog>
      )}
    </AnimatePresence>
  );
};

export default Modal;
