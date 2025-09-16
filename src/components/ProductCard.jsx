// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { Heart, ShoppingCart, Eye } from 'lucide-react';
// @ts-ignore;
import { Button, Card, CardContent, CardFooter, CardHeader, useToast } from '@/components/ui';

export function ProductCard({
  product,
  $w,
  onAddToCart
}) {
  const [isLiked, setIsLiked] = useState(false);
  const {
    toast
  } = useToast();
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product);
    }
    toast({
      title: "添加成功",
      description: `${product.name} 已加入购物车`
    });
  };
  const handleQuickView = () => {
    $w.utils.navigateTo({
      pageId: 'product-detail',
      params: {
        productId: product.id
      }
    });
  };
  return <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className="relative overflow-hidden">
        <img src={product.image} alt={product.name} className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" />
        <div className="absolute top-3 right-3">
          <Button variant="ghost" size="icon" className={`rounded-full bg-white/80 backdrop-blur-sm ${isLiked ? 'text-red-500' : 'text-gray-400'}`} onClick={() => setIsLiked(!isLiked)}>
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} />
          </Button>
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <Button variant="secondary" size="sm" className="mr-2" onClick={handleQuickView}>
            <Eye className="w-4 h-4 mr-1" />
            快速查看
          </Button>
          <Button onClick={handleAddToCart} className="bg-gold-600 hover:bg-gold-700">
            <ShoppingCart className="w-4 h-4 mr-1" />
            加入购物车
          </Button>
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-2 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-gold-600">¥{product.price}</span>
          <span className="text-sm text-gray-500">{product.material}</span>
        </div>
      </CardContent>
    </Card>;
}