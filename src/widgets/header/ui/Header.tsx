import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  AppBar,
  Toolbar,
  Typography,
  Button as MuiButton,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Divider,
  useTheme,
  useMediaQuery,
  Chip
} from '@mui/material';
import { useAuth } from '@/shared/hooks/UseAuth';
import Button from '@/shared/ui/Button/Button';
import Modal from '@/shared/ui/Modal/Modal';
import LoginForm from '@/features/auth/ui/LoginForm';
import RegisterForm from '@/features/auth/ui/RegisterForm';

const Header: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleLogout = () => {
    logout();
    navigate('/');
    setAnchorEl(null);
  };

  const handleLoginSuccess = () => {
    setIsLoginModalOpen(false);
  };

  const handleRegisterSuccess = () => {
    setIsRegisterModalOpen(false);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <>
      <AppBar position="static" elevation={1}>
        <Toolbar>
          {/* Логотип */}
          <Box component={Link} to="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', mr: 4 }}>
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Box
                sx={{
                  width: 40,
                  height: 40,
                  bgcolor: 'primary.main',
                  borderRadius: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: 1
                }}
              >
                <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>
                  D
                </Typography>
              </Box>
            </motion.div>
            <Typography variant="h6" sx={{ color: 'white', fontWeight: 'bold' }}>
              DogPad
            </Typography>
          </Box>

          {/* Навигация */}
          {!isMobile && (
            <Box sx={{ display: 'flex', gap: 2, flexGrow: 1 }}>
              <MuiButton
                component={Link}
                to="/"
                sx={{ color: 'white' }}
              >
                Мероприятия
              </MuiButton>
              {isAuthenticated && (
                <>
                  <MuiButton
                    component={Link}
                    to="/my-events"
                    sx={{ color: 'white' }}
                  >
                    Мои мероприятия
                  </MuiButton>
                  <MuiButton
                    component={Link}
                    to="/profile"
                    sx={{ color: 'white' }}
                  >
                    Профиль
                  </MuiButton>
                </>
              )}
            </Box>
          )}

          {/* Кнопки авторизации */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isAuthenticated ? (
              <>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mr: 1 }}>
                  <Chip 
                    label={`${user?.balance}₽`} 
                    size="small" 
                    color="secondary" 
                    variant="outlined"
                    sx={{ color: 'white', borderColor: 'white' }}
                  />
                </Box>
                <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
                  <Avatar 
                    src={user?.avatar} 
                    alt={user?.name}
                    sx={{ width: 32, height: 32 }}
                  />
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleMenuClose}
                >
                  <MenuItem>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar src={user?.avatar} sx={{ width: 24, height: 24 }} />
                      <Typography variant="body2">{user?.name}</Typography>
                    </Box>
                  </MenuItem>
                  <Divider />
                  <MenuItem onClick={handleLogout}>
                    <Typography variant="body2">Выйти</Typography>
                  </MenuItem>
                </Menu>
              </>
            ) : (
              <>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => setIsLoginModalOpen(true)}
                  sx={{ color: 'white', borderColor: 'white' }}
                >
                  Войти
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => setIsRegisterModalOpen(true)}
                >
                  Регистрация
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </AppBar>

      {/* Модальные окна */}
      <Modal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        title="Вход в систему"
        size="md"
      >
        <LoginForm onSuccess={handleLoginSuccess} />
      </Modal>

      <Modal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        title="Регистрация"
        size="md"
      >
        <RegisterForm onSuccess={handleRegisterSuccess} />
      </Modal>
    </>
  );
};

export default Header;