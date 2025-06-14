import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Box,
} from '@mui/material';
import { productService } from '../services/api';
import type { Product } from '../types';

export const ProductForm = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Partial<Omit<Product, 'price'> & { price: string }>>({
    name: '',
    description: '',
    price: '',
    category: '',
  });

  useEffect(() => {
    if (id) {
      loadProduct();
    }
  }, [id]);

  const loadProduct = async () => {
    try {
      const data = await productService.getById(id!);
      setProduct({
        name: data.name,
        description: data.description,
        price: String(data.price),
        category: data.category,
      });
    } catch (error) {
      console.error('Error loading product:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const productToSave = {
        ...product,
        price: Number((product.price || '').toString().replace(',', '.')),
      };
      if (id) {
        await productService.update(id, productToSave);
      } else {
        await productService.create(productToSave as Omit<Product, '_id' | 'createdAt'>);
      }
      navigate('/products');
    } catch (error) {
      console.error('Error saving product:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <Card>
        <CardContent>
          <Typography variant="h4" style={{ marginBottom: '20px' }}>
            {id ? 'Editar Produto' : 'Novo Produto'}
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Nome"
              value={product.name}
              onChange={(e) => setProduct({ ...product, name: e.target.value })}
              required
              style={{ marginBottom: '10px' }}
            />
            <TextField
              fullWidth
              label="Descrição"
              value={product.description}
              onChange={(e) => setProduct({ ...product, description: e.target.value })}
              required
              multiline
              rows={4}
              style={{ marginBottom: '10px' }}
            />
            <TextField
              fullWidth
              label="Preço"
              type="text"
              value={product.price}
              onChange={(e) => {
                const value = e.target.value.replace(/[^0-9.,]/g, '').replace(',', '.');
                setProduct({ ...product, price: value });
              }}
              required
              style={{ marginBottom: '10px' }}
            />
            <TextField
              fullWidth
              label="Categoria"
              value={product.category}
              onChange={(e) => setProduct({ ...product, category: e.target.value })}
              required
              style={{ marginBottom: '20px' }}
            />
            <Box display="flex" gap={2}>
              <Button type="submit" variant="contained" color="primary">
                {id ? 'Salvar' : 'Criar'}
              </Button>
              <Button
                variant="outlined"
                color="secondary"
                onClick={() => navigate('/products')}
              >
                Cancelar
              </Button>
            </Box>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}; 