// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { useToast, Button } from '@/components/ui';
// @ts-ignore;
import { ChevronLeft, ChevronRight, Heart, Share, Star, Truck, Shield, RotateCcw } from 'lucide-react';

import { Header } from '@/components/Header';
export default function ProductDetail(props) {
  const {
    $w,
    style
  } = props;
  const {
    toast
  } = useToast();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const product = {
    id: 1,
    name: "18K金钻石项链",
    price: 12800,
    originalPrice: 15800,
    images: ["https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=600&fit=crop", "https://images.unsplash.com/photo-1544376664-13b3e3c8d563?w=600&h=600&fit=crop", "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&h=600&fit=crop"],
    description: "这款18K金钻石项链采用精湛工艺打造，主石为天然钻石，辅以优质小钻环绕，彰显奢华气质。项链链条细腻柔美，佩戴舒适，适合各种场合搭配。",
    details: {
      material: "18K金",
      weight: "2.8g",
      diamond: "0.5ct",
      size: "40cm",
      origin: "意大利"
    },
    rating: 4.8,
    reviews: 128
  };
  const handleAddToCart = () => {
    toast({
      title: "添加成功",
      description: `${product.name} × ${quantity} 已加入购物车`
    });
  };
  const handleBuyNow = () => {
    $w.utils.navigateTo({
      pageId: 'checkout',
      params: {
        productId: product.id,
        quantity
      }
    });
  };
  return <div style={style} className="min-h-screen bg-white">
      <Header $w={$w} />
      
      <div className="container mx-auto px-4 py-6">
        {/* 返回按钮 */}
        <Button variant="ghost" onClick={() => $w.utils.navigateBack()} className="mb-4">
          <ChevronLeft className="w-4 h-4 mr-1" />
          返回
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* 商品图片 */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl">
              <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4">
                <Button variant="ghost" size="icon" className={`rounded-full bg-white/80 backdrop-blur-sm ${isLiked ? 'text-red-500' : 'text-gray-400'}`} onClick={() => setIsLiked(!isLiked)}>
                  <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
                </Button>
              </div>
            </div>
            
            <div className="flex space-x-2">
              {product.images.map((image, index) => <button key={index} onClick={() => setSelectedImage(index)} className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${selectedImage === index ? 'border-gold-600' : 'border-gray-200'}`}>
                  <img src={image} alt={`${product.name} ${index + 1}`} className="w-full h-full object-cover" />
                </button>)}
            </div>
          </div>

          {/* 商品信息 */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex items-center text-yellow-400">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="ml-1 text-sm font-medium">{product.rating}</span>
                </div>
                <span className="text-gray-500 text-sm">{product.reviews}条评价</span>
              </div>
              
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-3xl font-bold text-gold-600">¥{product.price}</span>
                <span className="text-lg text-gray-500 line-through">¥{product.originalPrice}</span>
                <span className="bg-red-100 text-red-600 px-2 py-1 rounded text-sm">
                  限时优惠
                </span>
              </div>
            </div>

            {/* 商品详情 */}
            <div className="space-y-3">
              <h3 className="font-semibold text-gray-900">产品详情</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
              
              <div className="grid grid-cols-2 gap-4 pt-4">
                {Object.entries(product.details).map(([key, value]) => <div key={key} className="flex justify-between">
                    <span className="text-gray-500">{key}:</span>
                    <span className="font-medium">{value}</span>
                  </div>)}
              </div>
            </div>

            {/* 数量选择 */}
            <div className="flex items-center space-x-4">
              <span className="font-medium">数量:</span>
              <div className="flex items-center border rounded-lg">
                <Button variant="ghost" size="icon" onClick={() => setQuantity(q => Math.max(1, q - 1))} className="h-8 w-8">
                  -
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button variant="ghost" size="icon" onClick={() => setQuantity(q => q + 1)} className="h-8 w-8">
                  +
                </Button>
              </div>
            </div>

            {/* 服务保障 */}
            <div className="grid grid-cols-3 gap-4 py-4 border-t">
              <div className="text-center">
                <Truck className="w-6 h-6 text-gold-600 mx-auto mb-2" />
                <span className="text-sm">全场包邮</span>
              </div>
              <div className="text-center">
                <Shield className="w-6 h-6 text-gold-600 mx-auto mb-2" />
                <span className="text-sm">正品保证</span>
              </div>
              <div className="text-center">
                <RotateCcw className="w-6 h-6 text-gold-600 mx-auto mb-2" />
                <span className="text-sm">7天退换</span>
              </div>
            </div>

            {/* 操作按钮 */}
            <div className="flex space-x-4 pt-4">
              <Button onClick={handleAddToCart} className="flex-1 bg-white border border-gold-600 text-gold-600 hover:bg-gold-50">
                加入购物车
              </Button>
              <Button onClick={handleBuyNow} className="flex-1 bg-gold-600 hover:bg-gold-700">
                立即购买
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>;
}