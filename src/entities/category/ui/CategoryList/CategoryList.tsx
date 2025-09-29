import React from 'react';
import { 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem, 
  Box,
  Typography 
} from '@mui/material';
import { motion } from 'framer-motion';
import { useCategories } from '@/shared/hooks/UseCategories';

export interface CategoryListProps {
  onCategoryChange: (categoryId: number | null) => void;
  selectedCategoryId?: number | null;
  label?: string;
  disabled?: boolean;
}

const CategoryList: React.FC<CategoryListProps> = ({
  onCategoryChange,
  selectedCategoryId = null,
  label = 'Фильтр по категории',
  disabled = false,
}) => {
  const { categories, loading } = useCategories();

  const handleCategoryChange = (event: any) => {
    const value = event.target.value;
    onCategoryChange(value === '' ? null : Number(value));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
        <Typography variant="h6" component="label">
          {label}:
        </Typography>
        
        <FormControl sx={{ minWidth: 200 }} disabled={disabled || loading}>
          <InputLabel>Категория</InputLabel>
          <Select
            value={selectedCategoryId || ''}
            onChange={handleCategoryChange}
            label="Категория"
          >
            <MenuItem value="">
              <em>Все категории</em>
            </MenuItem>
            {categories.map((category) => (
              <MenuItem key={category.id} value={category.id}>
                {category.name}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
    </motion.div>
  );
};

export default CategoryList;
