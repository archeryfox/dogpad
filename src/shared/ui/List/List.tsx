import React from 'react';
import {
  List as MuiList,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemButton,
  ListItemSecondaryAction,
  Typography,
  ListProps as MuiListProps,
  Divider
} from '@mui/material';
import { motion } from 'framer-motion';

export interface ListItemData {
  id: string | number;
  primary: string;
  secondary?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
  onClick?: () => void;
}

export interface ListProps extends Omit<MuiListProps, 'children'> {
  items: ListItemData[];
  title?: string;
  emptyText?: string;
  animated?: boolean;
  dividers?: boolean;
}

const List: React.FC<ListProps> = ({
  items,
  title,
  emptyText = 'Список пуст',
  animated = true,
  dividers = true,
  sx,
  ...props
}) => {
  if (items.length === 0) {
    return (
      <div>
        {title && (
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
        )}
        <Typography variant="body2" color="text.secondary">
          {emptyText}
        </Typography>
      </div>
    );
  }

  const listContent = (
    <MuiList sx={sx} {...props}>
      {items.map((item, index) => (
        <React.Fragment key={item.id}>
          <ListItem
            disablePadding={!!item.onClick}
            component={item.onClick ? ListItemButton : undefined}
            onClick={item.onClick}
          >
            {item.icon && (
              <ListItemIcon>
                {item.icon}
              </ListItemIcon>
            )}
            
            <ListItemText
              primary={item.primary}
              secondary={item.secondary}
            />
            
            {item.action && (
              <ListItemSecondaryAction>
                {item.action}
              </ListItemSecondaryAction>
            )}
          </ListItem>
          
          {dividers && index < items.length - 1 && <Divider />}
        </React.Fragment>
      ))}
    </MuiList>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {title && (
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
        )}
        {listContent}
      </motion.div>
    );
  }

  return (
    <div>
      {title && (
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
      )}
      {listContent}
    </div>
  );
};

export default List;
