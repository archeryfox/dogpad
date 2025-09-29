import React from 'react';
import {
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TableProps as MuiTableProps,
  TableContainerProps,
  Typography,
  Box
} from '@mui/material';
import { motion } from 'framer-motion';

export interface Column<T = any> {
  id: string;
  label: string;
  minWidth?: number;
  align?: 'right' | 'left' | 'center';
  format?: (value: any, row: T) => React.ReactNode;
  sortable?: boolean;
}

export interface TableProps<T = any> extends Omit<TableContainerProps, 'children'> {
  columns: Column<T>[];
  rows: T[];
  title?: string;
  emptyText?: string;
  animated?: boolean;
  stickyHeader?: boolean;
  maxHeight?: number;
}

const Table = <T extends Record<string, any>>({
  columns,
  rows,
  title,
  emptyText = 'Нет данных',
  animated = true,
  stickyHeader = false,
  maxHeight,
  sx,
  ...props
}: TableProps<T>) => {
  if (rows.length === 0) {
    return (
      <Box>
        {title && (
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
        )}
        <Typography variant="body2" color="text.secondary">
          {emptyText}
        </Typography>
      </Box>
    );
  }

  const tableContent = (
    <TableContainer 
      component={Paper} 
      sx={{ maxHeight, ...sx }} 
      {...props}
    >
      <MuiTable stickyHeader={stickyHeader}>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell
                key={column.id}
                align={column.align}
                style={{ minWidth: column.minWidth }}
              >
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, index) => (
            <TableRow hover key={index}>
              {columns.map((column) => {
                const value = row[column.id];
                return (
                  <TableCell key={column.id} align={column.align}>
                    {column.format ? column.format(value, row) : value}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableBody>
      </MuiTable>
    </TableContainer>
  );

  if (animated) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {title && (
          <Typography variant="h6" gutterBottom>
            {title}
          </Typography>
        )}
        {tableContent}
      </motion.div>
    );
  }

  return (
    <Box>
      {title && (
        <Typography variant="h6" gutterBottom>
          {title}
        </Typography>
      )}
      {tableContent}
    </Box>
  );
};

export default Table;
