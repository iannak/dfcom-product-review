import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Rating,
  Box,
  CardActions,
  Container,
} from '@mui/material';
import type { Product } from '@/types';
import { productService, reviewService } from '@/services/api';
import { formatPrice, fixPriceFromDb } from '@/utils/formatPrice';

const REVIEW_ADDED_EVENT = 'reviewAdded';

interface ReviewAddedEvent extends CustomEvent {
  detail: {
    productId: string;
  };
}

export const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [ratings, setRatings] = useState<Record<string, { average: number, total: number }>>({});

  useEffect(() => {
    loadProducts();
    const handleReviewAdded = (event: Event) => {
      const customEvent = event as ReviewAddedEvent;
      const { productId } = customEvent.detail;
      (async () => {
        try {
          const { averageRating, totalReviews } = await reviewService.getAverageRating(productId);
          setRatings(prev => ({
            ...prev,
            [productId]: { average: averageRating, total: totalReviews }
          }));
        } catch (error) {
          console.error('Error updating rating:', error);
        }
      })();
    };
    window.addEventListener(REVIEW_ADDED_EVENT, handleReviewAdded);
    return () => {
      window.removeEventListener(REVIEW_ADDED_EVENT, handleReviewAdded);
    };
  }, []);

  const loadProducts = async () => {
    try {
      const data = await productService.getAll();
      setProducts(data);
      const ratingsData: Record<string, { average: number, total: number }> = {};
      for (const product of data) {
        try {
          const { averageRating, totalReviews } = await reviewService.getAverageRating(product._id);
          ratingsData[product._id] = { average: averageRating, total: totalReviews };
        } catch (error) {
          ratingsData[product._id] = { average: 0, total: 0 };
        }
      }
      setRatings(ratingsData);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este produto?')) {
      try {
        await productService.delete(id);
        loadProducts();
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', width: '100vw', bgcolor: '#f5f6fa', py: 4, px: 0, position: 'absolute', top: 0, left: 0 }}>
      <Container maxWidth="lg" sx={{ px: { xs: 1, sm: 2, md: 4 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h4" fontWeight={700} color="primary.main" letterSpacing={1}>
            Produtos
          </Typography>
          <Button variant="contained" color="primary" component={Link} to="/products/new" sx={{ borderRadius: 2, boxShadow: 2, fontWeight: 600, px: 3, py: 1 }}>
            Novo Produto
          </Button>
        </Box>
        <Grid container spacing={4} alignItems="stretch" justifyContent="center">
          {products.map((product) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={product._id} display="flex">
              <Card sx={{ width: '100%', minWidth: 260, maxWidth: 350, borderRadius: 4, boxShadow: 3, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minHeight: 340, transition: 'box-shadow 0.2s', ':hover': { boxShadow: 8 }, mx: 'auto' }}>
                <CardContent>
                  <Typography variant="h6" fontWeight={700} gutterBottom sx={{ wordBreak: 'break-word' }}>{product.name}</Typography>
                  <Typography color="text.secondary" fontSize={15} gutterBottom>{product.category}</Typography>
                  <Typography
                    variant="body2"
                    sx={{
                      mt: 1,
                      mb: 2,
                      color: 'text.secondary',
                      minHeight: 48,
                      wordBreak: 'break-word',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {product.description}
                  </Typography>
                  <Typography variant="h6" color="primary" sx={{ mb: 1, fontWeight: 700 }}>
                    {formatPrice(fixPriceFromDb(product.price))}
                  </Typography>
                  <Box display="flex" alignItems="center" mb={2}>
                    <Rating
                      value={ratings[product._id]?.average || 0}
                      readOnly
                      precision={0.5}
                      size="small"
                    />
                    <Typography variant="body2" ml={1} color="text.secondary">
                      {ratings[product._id]?.total
                        ? `(${ratings[product._id].average.toFixed(1)})`
                        : '(Sem avaliações)'}
                    </Typography>
                  </Box>
                </CardContent>
                <CardActions sx={{ justifyContent: 'space-between', p: 2, pt: 0 }}>
                  <Button
                    variant="outlined"
                    color="primary"
                    component={Link}
                    to={`/products/${product._id}`}
                    sx={{ borderRadius: 2, fontWeight: 500, px: 2 }}
                  >
                    Detalhes
                  </Button>
                  <Button
                    variant="outlined"
                    color="secondary"
                    component={Link}
                    to={`/products/${product._id}/edit`}
                    sx={{ borderRadius: 2, fontWeight: 500, px: 2 }}
                  >
                    Editar
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={() => handleDelete(product._id)}
                    sx={{ borderRadius: 2, fontWeight: 500, px: 2 }}
                  >
                    Excluir
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
