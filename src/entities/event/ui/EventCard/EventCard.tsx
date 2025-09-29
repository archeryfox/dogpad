import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box,
  Chip,
  Avatar,
  Stack,
  IconButton,
  CardActions
} from '@mui/material';
import { Event, User } from '@/shared/types';
import { Button, Modal } from '@/shared/ui';

export interface EventCardProps {
  event: Event;
  user?: User | null;
  isSubscribed?: boolean;
  onSubscribe?: (eventId: number) => void;
  onUnsubscribe?: (eventId: number) => void;
  inProfileFeed?: boolean;
  inSession?: boolean;
  className?: string;
}

const EventCard: React.FC<EventCardProps> = ({
  event,
  user,
  isSubscribed = false,
  onSubscribe,
  onUnsubscribe,
  inProfileFeed = false,
  inSession = false,
  className,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Проверка, является ли текущий пользователь спикером этого мероприятия
  const isSpeaker = event.speakers?.some((speaker: any) => speaker.speaker.user?.id === user?.id) || inSession;

  const handleSubscribe = () => {
    if (event.isPaid && event.price > 0) {
      setIsModalOpen(true);
    } else {
      onSubscribe?.(event.id);
    }
  };

  const handleConfirmSubscribe = () => {
    onSubscribe?.(event.id);
    setIsModalOpen(false);
  };

  const handleUnsubscribe = () => {
    onUnsubscribe?.(event.id);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: "easeInOut"
      }
    },
    hover: {
      y: -10,
      boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20
      }
    }
  };

  const imageVariants = {
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeInOut"
      }
    }
  };

  const categoryVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.3
      }
    })
  };

  return (
    <>
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        whileHover="hover"
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        layoutId={`event-card-${event.id}`}
      >
        <Card 
          sx={{ 
            height: '100%', 
            display: 'flex', 
            flexDirection: 'column',
            transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
            '&:hover': {
              transform: 'translateY(-4px)',
              boxShadow: 4
            }
          }}
        >
          {/* Изображение мероприятия */}
          {event.image && !inProfileFeed && (
            <motion.div whileHover="hover">
              <CardMedia
                component="img"
                height="200"
                image={event.image}
                alt={event.name}
                sx={{ objectFit: 'cover' }}
              />
            </motion.div>
          )}

          <CardContent sx={{ flexGrow: 1 }}>
            {/* Название и дата мероприятия */}
            <Typography 
              variant="h6" 
              component={Link} 
              to={`/event/${event.id}`}
              sx={{ 
                textDecoration: 'none',
                color: 'primary.main',
                fontWeight: 'bold',
                mb: 1,
                '&:hover': { color: 'primary.dark' }
              }}
            >
              {event.name}
            </Typography>
            
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {format(new Date(event.date), 'dd.MM.yyyy HH:mm')}
            </Typography>

            {/* Место проведения */}
            <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
              <motion.div
                initial={{ scale: 1 }}
                animate={{ scale: isHovered ? 1.2 : 1 }}
                transition={{ duration: 0.3 }}
              >
                📍
              </motion.div>
              <Typography variant="body2" color="text.secondary">
                {event.venue?.name ?? "Онлайн"}
              </Typography>
            </Stack>

            {/* Стоимость */}
            <Box sx={{ mb: 2 }}>
              {event.isPaid && event.price ? (
                <Chip 
                  label={`Стоимость: ${event.price}₽`} 
                  color="error" 
                  variant="outlined" 
                  size="small"
                />
              ) : (
                <Chip 
                  label="Бесплатное мероприятие" 
                  color="success" 
                  variant="outlined" 
                  size="small"
                />
              )}
            </Box>

            {/* Организатор */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              p: 2, 
              bgcolor: 'grey.50', 
              borderRadius: 1, 
              mb: 2 
            }}>
              <Avatar 
                src={event.organizer?.avatar} 
                alt={event.organizer?.name}
                sx={{ width: 40, height: 40, mr: 2 }}
              />
              <Box>
                <Typography variant="body2" fontWeight="medium">
                  {event.organizer?.name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {event.organizer?.email}
                </Typography>
              </Box>
            </Box>

            {/* Категории */}
            {event.categories?.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" fontWeight="bold" sx={{ mb: 1, display: 'block' }}>
                  Категории:
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {event.categories.map((category: any, index: number) => (
                    <motion.div
                      key={index}
                      custom={index}
                      variants={categoryVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <Chip 
                        label={category.category.name} 
                        size="small" 
                        color="primary" 
                        variant="outlined"
                      />
                    </motion.div>
                  ))}
                </Stack>
              </Box>
            )}

            {/* Спикеры */}
            {event.speakers?.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" fontWeight="bold" sx={{ mb: 1, display: 'block' }}>
                  Спикеры:
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                  {event.speakers.map((speaker: any, index: number) => (
                    <motion.div
                      key={index}
                      custom={index}
                      variants={categoryVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <Chip 
                        label={speaker.speaker.name} 
                        size="small" 
                        color="secondary" 
                        variant="outlined"
                      />
                    </motion.div>
                  ))}
                </Stack>
              </Box>
            )}
          </CardContent>

          <CardActions sx={{ justifyContent: 'space-between', p: 2 }}>
            <Typography 
              component={Link} 
              to={`/event/${event.id}`}
              sx={{ 
                textDecoration: 'none',
                color: 'primary.main',
                fontSize: '0.875rem',
                fontWeight: 'medium',
                '&:hover': { color: 'primary.dark' }
              }}
            >
              Подробнее →
            </Typography>

            {isSpeaker ? (
              <Chip 
                label="Вы спикер 🧐" 
                color="warning" 
                variant="outlined" 
                size="small"
              />
            ) : (
              !isSubscribed ? (
                <Button
                  variant="contained"
                  size="small"
                  onClick={handleSubscribe}
                >
                  Подписаться
                </Button>
              ) : (
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  onClick={handleUnsubscribe}
                >
                  Отписаться
                </Button>
              )
            )}
          </CardActions>
        </Card>
      </motion.div>

      {/* Модальное окно подтверждения оплаты */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Подтвердите оплату"
        size="md"
      >
        <div className="space-y-4">
          <p className="text-gray-600">
            Вы собираетесь подписаться на платное мероприятие "{event.name}"
            стоимостью {event.price}₽.
            Средства будут списаны с вашего баланса.
          </p>
          
          <div className="flex justify-end space-x-3">
            <Button
              variant="secondary"
              onClick={() => setIsModalOpen(false)}
            >
              Отменить
            </Button>
            <Button
              variant="primary"
              onClick={handleConfirmSubscribe}
            >
              Подтвердить
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default EventCard;
