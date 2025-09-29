import React, { useEffect } from 'react';
import { 
  Box, 
  Typography, 
  Button, 
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert
} from '@mui/material';
import { Add as AddIcon, Delete as DeleteIcon } from '@mui/icons-material';
import { motion } from 'framer-motion';
import { Table } from '@/shared/ui';
import { useEventCategories } from '@/shared/hooks/UseEventCategories';

const EventCategoryList: React.FC = () => {
  const { 
    eventCategories, 
    loading, 
    fetchEventCategories, 
    addEventCategory, 
    deleteEventCategory,
    error 
  } = useEventCategories();

  const [isAddDialogOpen, setIsAddDialogOpen] = React.useState(false);
  const [newEventId, setNewEventId] = React.useState('');
  const [newCategoryId, setNewCategoryId] = React.useState('');

  useEffect(() => {
    fetchEventCategories();
  }, [fetchEventCategories]);

  const handleAddEventCategory = () => {
    if (newEventId && newCategoryId) {
      addEventCategory(Number(newEventId), Number(newCategoryId));
      setNewEventId('');
      setNewCategoryId('');
      setIsAddDialogOpen(false);
    }
  };

  const handleDeleteEventCategory = (id: number) => {
    if (window.confirm('Вы уверены, что хотите удалить эту связь категории с мероприятием?')) {
      deleteEventCategory(id);
    }
  };

  const columns = [
    { id: 'eventId', label: 'ID Мероприятия', minWidth: 150 },
    { id: 'categoryId', label: 'ID Категории', minWidth: 150 },
    {
      id: 'actions',
      label: 'Действия',
      minWidth: 100,
      align: 'center' as const,
      render: (_: any, row: any) => (
        <IconButton
          onClick={() => handleDeleteEventCategory(row.id)}
          color="error"
          size="small"
        >
          <DeleteIcon />
        </IconButton>
      ),
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Box sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4" component="h1">
            Связи мероприятий и категорий
          </Typography>
          
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => setIsAddDialogOpen(true)}
          >
            Добавить связь
          </Button>
        </Box>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Table
          columns={columns}
          data={eventCategories}
          loading={loading}
          emptyText="Нет связей между мероприятиями и категориями"
        />

        <Dialog open={isAddDialogOpen} onClose={() => setIsAddDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Добавить связь мероприятия и категории</DialogTitle>
          <DialogContent>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 1 }}>
              <TextField
                label="ID Мероприятия"
                type="number"
                value={newEventId}
                onChange={(e) => setNewEventId(e.target.value)}
                fullWidth
              />
              <TextField
                label="ID Категории"
                type="number"
                value={newCategoryId}
                onChange={(e) => setNewCategoryId(e.target.value)}
                fullWidth
              />
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setIsAddDialogOpen(false)}>
              Отмена
            </Button>
            <Button 
              onClick={handleAddEventCategory}
              variant="contained"
              disabled={!newEventId || !newCategoryId}
            >
              Добавить
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </motion.div>
  );
};

export default EventCategoryList;
