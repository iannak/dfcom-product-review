import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Rating,
  Box,
  Divider,
  CardActions,
  Stack,
  IconButton,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { productService, reviewService } from '../services/api';
import type { Product, Review } from '../types';

// Create a custom event for review updates
const REVIEW_ADDED_EVENT = 'reviewAdded';

export const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [averageRating, setAverageRating] = useState(0);
  const [newReview, setNewReview] = useState({
    author: '',
    rating: 5,
    comment: '',
  });

  useEffect(() => {
    if (id) {
      loadProduct();
      loadReviews();
    }
  }, [id]);

  const loadProduct = async () => {
    try {
      const data = await productService.getById(id!);
      setProduct(data);
    } catch (error) {
      console.error('Error loading product:', error);
    }
  };

  const loadReviews = async () => {
    try {
      const [reviewsData, ratingData] = await Promise.all([
        reviewService.getByProduct(id!),
        reviewService.getAverageRating(id!),
      ]);
      setReviews(reviewsData);
      setAverageRating(ratingData.averageRating);
    } catch (error) {
      console.error('Error loading reviews:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Tem certeza que deseja excluir este produto?')) {
      try {
        await productService.delete(id!);
        navigate('/products');
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await reviewService.create({
        productId: id!,
        ...newReview,
      });
      setNewReview({ author: '', rating: 5, comment: '' });
      await loadReviews();
      
      // Dispatch event to notify other components about the new review
      window.dispatchEvent(new CustomEvent(REVIEW_ADDED_EVENT, {
        detail: { productId: id }
      }));
    } catch (error) {
      console.error('Error creating review:', error);
    }
  };

  if (!product) {
    return <Typography>Carregando...</Typography>;
  }

  return (
    <Box sx={{ p: { xs: 1, sm: 2, md: 4 }, maxWidth: 700, mx: 'auto' }}>
      <Box sx={{ mb: 2 }}>
        <IconButton onClick={() => navigate(-1)} color="primary" size="large">
          <ArrowBackIcon />
        </IconButton>
      </Box>
      <Card sx={{ borderRadius: 3, boxShadow: 4, mb: 3 }}>
        <CardContent>
          <Typography variant="h4" fontWeight={700}>{product.name}</Typography>
          <Typography color="text.secondary" fontSize={16}>{product.category}</Typography>
          <Typography variant="body1" sx={{ mt: 2 }}>{product.description}</Typography>
          <Typography variant="h5" color="primary" sx={{ mt: 2, mb: 1 }}>
            R$ {product.price.toFixed(2)}
          </Typography>
          <Box display="flex" alignItems="center" mt={2}>
            <Rating value={averageRating} readOnly precision={0.5} />
            <Typography variant="body2" sx={{ ml: 2 }}>
              ({reviews.length} avaliações)
            </Typography>
          </Box>
          <CardActions sx={{ mt: 2, gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => navigate(`/products/${id}/edit`)}
              sx={{ borderRadius: 2 }}
            >
              Editar Produto
            </Button>
            <Button variant="outlined" color="error" onClick={handleDelete} sx={{ borderRadius: 2 }}>
              Excluir Produto
            </Button>
          </CardActions>
        </CardContent>
      </Card>

      <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
        <CardContent>
          <Typography variant="h5" fontWeight={600}>Avaliações</Typography>
          <form onSubmit={handleSubmitReview} style={{ marginTop: 20 }}>
            <Stack spacing={2}>
              <TextField
                fullWidth
                label="Seu nome"
                value={newReview.author}
                onChange={(e) => setNewReview({ ...newReview, author: e.target.value })}
                required
              />
              <Box display="flex" alignItems="center">
                <Typography component="legend" sx={{ mr: 2 }}>Sua avaliação:</Typography>
                <Rating
                  value={newReview.rating}
                  onChange={(_, value) => setNewReview({ ...newReview, rating: value || 5 })}
                />
              </Box>
              <TextField
                fullWidth
                label="Seu comentário"
                multiline
                rows={3}
                value={newReview.comment}
                onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                required
              />
              <Button type="submit" variant="contained" color="primary" sx={{ borderRadius: 2, alignSelf: 'flex-start' }}>
                Enviar Avaliação
              </Button>
            </Stack>
          </form>

          <Divider sx={{ my: 3 }} />

          <Stack spacing={2}>
            {reviews.map((review) => (
              <Box key={review._id}>
                <Box display="flex" justifyContent="space-between" alignItems="center">
                  <Typography variant="subtitle1" fontWeight={600}>{review.author}</Typography>
                  <Rating value={review.rating} readOnly size="small" />
                </Box>
                <Typography variant="body2" color="text.secondary">
                  {new Date(review.createdAt).toLocaleDateString()}
                </Typography>
                <Typography variant="body1" sx={{ mt: 1 }}>{review.comment}</Typography>
                <Divider sx={{ mt: 2 }} />
              </Box>
            ))}
            {reviews.length === 0 && (
              <Typography variant="body2" color="text.secondary">Nenhuma avaliação ainda.</Typography>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}; 