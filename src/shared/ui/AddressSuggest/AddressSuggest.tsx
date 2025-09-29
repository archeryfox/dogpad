import React, { useState } from 'react';
import { 
  Autocomplete, 
  TextField, 
  CircularProgress,
  Box 
} from '@mui/material';
import { motion } from 'framer-motion';

export interface AddressSuggestion {
  name: string;
  coordinates: [number, number];
}

export interface AddressSuggestProps {
  onAddressSelect: (coordinates: [number, number]) => void;
  setAddressText: (text: string) => void;
  placeholder?: string;
  label?: string;
  disabled?: boolean;
}

const AddressSuggest: React.FC<AddressSuggestProps> = ({
  onAddressSelect,
  setAddressText,
  placeholder = 'Введите адрес',
  label = 'Адрес',
  disabled = false,
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<AddressSuggestion[]>([]);
  const [loading, setLoading] = useState(false);

  const handleInputChange = async (value: string) => {
    setQuery(value);
    setAddressText(value);

    if (value.length > 1) {
      setLoading(true);
      try {
        const response = await fetch(
          `https://geocode-maps.yandex.ru/1.x/?apikey=7e3a7d16-eafb-487d-89fa-c51c36723612&format=json&geocode=${value}`
        );

        if (!response.ok) {
          throw new Error(`Ошибка ${response.status}: ${response.statusText}`);
        }

        const data = await response.json();
        const newSuggestions: AddressSuggestion[] = data.response.GeoObjectCollection.featureMember.map((item: any) => ({
          name: item.GeoObject.metaDataProperty.GeocoderMetaData.text,
          coordinates: item.GeoObject.Point.pos.split(' ').map(Number).reverse() as [number, number],
        }));
        setSuggestions(newSuggestions);
      } catch (error) {
        console.error('Ошибка при получении подсказок:', error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    } else {
      setSuggestions([]);
    }
  };

  const handleSuggestionSelect = (suggestion: AddressSuggestion | null) => {
    if (suggestion) {
      setQuery(suggestion.name);
      setAddressText(suggestion.name);
      onAddressSelect(suggestion.coordinates);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Autocomplete
        value={suggestions.find(s => s.name === query) || null}
        onChange={(_, newValue) => handleSuggestionSelect(newValue as AddressSuggestion | null)}
        onInputChange={(_, newInputValue) => handleInputChange(newInputValue)}
        options={suggestions}
        getOptionLabel={(option) => typeof option === 'string' ? option : option.name}
        loading={loading}
        disabled={disabled}
        freeSolo
        renderInput={(params) => (
          <TextField
            {...params}
            label={label}
            placeholder={placeholder}
            InputProps={{
              ...params.InputProps,
              endAdornment: (
                <>
                  {loading ? <CircularProgress color="inherit" size={20} /> : null}
                  {params.InputProps.endAdornment}
                </>
              ),
            }}
          />
        )}
        renderOption={(props, option) => (
          <Box component="li" {...props}>
            {option.name}
          </Box>
        )}
        noOptionsText="Начните вводить адрес"
        loadingText="Поиск адресов..."
      />
    </motion.div>
  );
};

export default AddressSuggest;
