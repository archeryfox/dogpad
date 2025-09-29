import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { 
  Container, 
  Typography, 
  Box, 
  Grid, 
  Paper, 
  FormControl, 
  InputLabel, 
  Select, 
  MenuItem,
  Stack,
  Chip
} from '@mui/material';
import { useEvents } from '@/shared/hooks/UseEvents';
import { useAuth } from '@/shared/hooks/UseAuth';
import { useSubscriptions } from '@/shared/hooks/UseSubscriptions';
import EventCard from '@/entities/event/ui/EventCard/EventCard';
import Button from '@/shared/ui/Button/Button';
import Input from '@/shared/ui/Input/Input';
import { cn } from '@/shared/ui/Utils/cn';

const EventFeed: React.FC = () => {
  const { user } = useAuth();
  const { 
    events, 
    filters, 
    getFilteredEvents, 
    setFilters
  } = useEvents();
  const { subscriptions, createSubscription, createPaidSubscription, deleteSubscription } = useSubscriptions();

  // Состояния для пагинации
  const [currentPage, setCurrentPage] = useState(1);
  const [eventsPerPage, setEventsPerPage] = useState(9);

  // Получаем отфильтрованные мероприятия
  const filteredEvents = useMemo(() => {
    return getFilteredEvents();
  }, [events, filters, getFilteredEvents]);

  // Получаем текущие мероприятия для отображения на странице
  const currentEvents = useMemo(() => {
    const indexOfLastEvent = currentPage * eventsPerPage;
    const indexOfFirstEvent = indexOfLastEvent - eventsPerPage;
    return filteredEvents.slice(indexOfFirstEvent, indexOfLastEvent);
  }, [filteredEvents, currentPage, eventsPerPage]);

  const totalPages = Math.ceil(filteredEvents.length / eventsPerPage);

  // Функция для подписки на мероприятие
  const handleSubscribe = async (eventId: number) => {
    if (!user) {
      return;
    }

    const event = events.find(e => e.id === eventId);
    if (!event) return;

    try {
      if (event.isPaid && event.price > 0) {
        await createPaidSubscription(eventId, user.id, event.price);
      } else {
        await createSubscription(eventId, user.id);
      }
    } catch (error) {
      console.error('Ошибка при подписке:', error);
    }
  };

  // Функция для отписки от мероприятия
  const handleUnsubscribe = async (eventId: number) => {
    const subscription = subscriptions.find(sub => sub.eventId === eventId && sub.userId === user?.id);
    if (subscription) {
      await deleteSubscription(subscription.id);
    }
  };

  // Функция для изменения поискового запроса
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ searchQuery: e.target.value });
    setCurrentPage(1);
  };

  // Функция для изменения параметра сортировки
  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFilters({ sortBy: e.target.value as any });
    setCurrentPage(1);
  };

  // Функция для изменения количества мероприятий на странице
  const handleEventsPerPageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setEventsPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  // Функция для перехода на определенную страницу
  const goToPage = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Компонент пагинации
  const CustomPagination = () => {
    if (totalPages <= 1) return null;

    const pageNumbers = [];
    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + 4);

    if (endPage === totalPages) {
      startPage = Math.max(1, endPage - 4);
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }

    return (
      <div className="flex justify-center mt-8">
        <nav className="inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
          {/* Кнопка "Предыдущая" */}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="rounded-l-md"
          >
            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </Button>

          {/* Номера страниц */}
          {pageNumbers.map(number => (
            <Button
              key={number}
              variant={currentPage === number ? "primary" : "secondary"}
              size="sm"
              onClick={() => goToPage(number)}
              className={cn(
                currentPage === number ? 'z-10 bg-blue-50 border-blue-500 text-blue-600' : ''
              )}
            >
              {number}
            </Button>
          ))}

          {/* Кнопка "Следующая" */}
          <Button
            variant="secondary"
            size="sm"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="rounded-r-md"
          >
            <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
            </svg>
          </Button>
        </nav>
      </div>
    );
  };

  // Анимации для карточек событий
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Typography variant="h3" component="h1" textAlign="center" gutterBottom sx={{ mb: 4 }}>
          Лента мероприятий
        </Typography>
      </motion.div>

      {/* Поиск и фильтры */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
          <Stack spacing={3}>
            {/* Поле поиска */}
            <Input
              type="text"
              placeholder="Поиск по названию"
              value={filters.searchQuery || ''}
              onChange={handleSearchChange}
              fullWidth
            />

            {/* Фильтры и сортировка */}
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
              <FormControl size="small" sx={{ minWidth: 150 }}>
                <InputLabel>Сортировать по</InputLabel>
                <Select
                  value={filters.sortBy || 'date'}
                  onChange={(e) => handleSortChange(e as any)}
                  label="Сортировать по"
                >
                  <MenuItem value="date">По дате</MenuItem>
                  <MenuItem value="name">По названию</MenuItem>
                  <MenuItem value="price">По цене</MenuItem>
                </Select>
              </FormControl>
              
              <FormControl size="small" sx={{ minWidth: 120 }}>
                <InputLabel>Показывать по</InputLabel>
                <Select
                  value={eventsPerPage}
                  onChange={(e) => handleEventsPerPageChange(e as any)}
                  label="Показывать по"
                >
                  <MenuItem value={6}>6</MenuItem>
                  <MenuItem value={9}>9</MenuItem>
                  <MenuItem value={12}>12</MenuItem>
                  <MenuItem value={24}>24</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </Stack>
        </Paper>
      </motion.div>

      {/* Информация о результатах поиска */}
      {filteredEvents.length > 0 && (
        <Box sx={{ mb: 2 }}>
          <Chip 
            label={`Показано ${Math.min((currentPage - 1) * eventsPerPage + 1, filteredEvents.length)}-${Math.min(currentPage * eventsPerPage, filteredEvents.length)} из ${filteredEvents.length} мероприятий`}
            color="primary"
            variant="outlined"
          />
        </Box>
      )}
      
      {/* Результаты поиска */}
      {filteredEvents.length > 0 ? (
        <>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <Grid container spacing={3}>
              {currentEvents.map((event) => {
                const isSubscribed = subscriptions.some(sub => sub.eventId === event.id && sub.userId === user?.id);
                return (
                  <Grid item xs={12} sm={6} lg={4} key={event.id}>
                    <EventCard
                      event={event}
                      user={user}
                      isSubscribed={isSubscribed}
                      onSubscribe={handleSubscribe}
                      onUnsubscribe={handleUnsubscribe}
                    />
                  </Grid>
                );
              })}
            </Grid>
          </motion.div>
          
          {/* Пагинация */}
          <CustomPagination />
        </>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <Typography variant="h5" color="text.secondary" gutterBottom>
              Мероприятия не найдены
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Попробуйте изменить параметры поиска или фильтры
            </Typography>
          </Box>
        </motion.div>
      )}
    </Container>
  );
};

export default EventFeed;
