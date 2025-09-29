import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '@/shared/ui/Button/Button';

const NotFoundPage: React.FC = () => {
  return (
    <motion.div 
      className="flex flex-col items-center justify-center h-screen bg-gray-100 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.h1 
        className="text-6xl font-bold text-red-500"
        initial={{ scale: 0.5 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        404
      </motion.h1>
      
      <motion.h2 
        className="text-2xl mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
      >
        Страница не найдена
      </motion.h2>
      
      <motion.p 
        className="mt-2 text-lg text-gray-600"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        Кажется, что вы пытаетесь перейти на несуществующую страницу.
      </motion.p>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <Link to="/">
          <Button variant="primary" size="lg" className="mt-6">
            Вернуться на главную
          </Button>
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default NotFoundPage;
