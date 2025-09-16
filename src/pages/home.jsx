// @ts-ignore;
import React, { useState, useEffect } from 'react';
// @ts-ignore;
import { useToast, Button } from '@/components/ui';
// @ts-ignore;
import { ChevronRight, Sparkles, Crown, Diamond } from 'lucide-react';

import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { TabBar } from '@/components/TabBar';
export default function Home(props) {
  const {
    $w,
    style
  } = props;
  const {
    toast
  } = useToast();
  const [cartCount, setCartCount] = useState(0);
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);

  // 模拟商品数据
  const mockProducts = [{
    id: 1,
    name: "18K金钻石项链",
    description: "精致18K金镶嵌天然钻石，优雅奢华",
    price: 12800,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=500&fit=crop",
    material: "18K金"
  }, {
    id: 2,
    name: "珍珠耳环",
    description: "天然海水珍珠，温润典雅",
    price: 5800,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=500&fit=crop",
    material: "珍珠"
  }, {
    id: 3,
    name: "蓝宝石戒指",
    description: "斯里兰卡天然蓝宝石，皇室风范",
    price: 25800,
    image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=500&h=500&fit=crop",
    material: "铂金"
  }, {
    id: 4,
    name: "翡翠手镯",
    description: "缅甸A货翡翠，通透翠绿",
    price: 36800,
    image: "https://images.unsplash.com/photo-1544376664-13b3e3c8d563?w=500&h=500&fit=crop",
    material: "翡翠"
  }];
  useEffect(() => {
    setProducts(mockProducts);
    setFeaturedProducts(mockProducts.slice(0, 2));
  }, []);
  const handleAddToCart = product => {
    setCartCount(prev => prev + 1);
  };
  const categories = [{
    name: "项链",
    icon: Diamond,
    count: 56
  }, {
    name: "戒指",
    icon: Crown,
    count: 42
  }, {
    name: "耳环",
    icon: Sparkles,
    count: 38
  }, {
    name: "手镯",
    icon: Crown,
    count: 29
  }];
  return <div style={style} className="min-h-screen bg-gray-50 pb-20">
      <Header $w={$w} cartCount={cartCount} />
      
      <main className="container mx-auto px-4 py-6">
        {/* Banner 轮播 */}
        <div className="relative rounded-2xl overflow-hidden mb-8">
          <img src="https://images.unsplash.com/photo-1599643478517-a344d5f4eb54?w=1200&h=400&fit=crop" alt="珠宝展示" className="w-full h-64 object-cover" />
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="text-center text-white">
              <h2 className="text-3xl font-bold mb-2">奢华珠宝 璀璨人生</h2>
              <p className="text-lg">精选全球优质珠宝，打造专属奢华体验</p>
            </div>
          </div>
        </div>

        {/* 分类导航 */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">热门分类</h3>
            <Button variant="ghost" className="text-gold-600">
              查看全部 <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category, index) => {
            const Icon = category.icon;
            return <div key={index} className="bg-white rounded-xl p-6 text-center cursor-pointer hover:shadow-md transition-shadow" onClick={() => $w.utils.navigateTo({
              pageId: 'category',
              params: {
                category: category.name
              }
            })}>
                  <Icon className="w-8 h-8 text-gold-600 mx-auto mb-3" />
                  <h4 className="font-semibold text-gray-900 mb-1">{category.name}</h4>
                  <p className="text-sm text-gray-500">{category.count}款商品</p>
                </div>;
          })}
          </div>
        </section>

        {/* 精选商品 */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">精选推荐</h3>
            <Button variant="ghost" className="text-gold-600">
              更多推荐 <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map(product => <ProductCard key={product.id} product={product} $w={$w} onAddToCart={handleAddToCart} />)}
          </div>
        </section>

        {/* 新品上市 */}
        <section>
          <h3 className="text-2xl font-bold text-gray-900 mb-6">新品上市</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredProducts.map(product => <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-sm">
                <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h4 className="font-semibold text-gray-900 mb-2">{product.name}</h4>
                  <p className="text-gold-600 text-xl font-bold">¥{product.price}</p>
                </div>
              </div>)}
          </div>
        </section>
      </main>

      <TabBar $w={$w} activeTab="home" />
    </div>;
}