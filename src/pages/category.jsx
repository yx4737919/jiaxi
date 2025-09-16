// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { useToast, Button, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui';
// @ts-ignore;
import { Filter, Grid, List, ChevronDown } from 'lucide-react';

import { Header } from '@/components/Header';
import { ProductCard } from '@/components/ProductCard';
import { TabBar } from '@/components/TabBar';
export default function Category(props) {
  const {
    $w,
    style
  } = props;
  const {
    toast
  } = useToast();
  const [cartCount, setCartCount] = useState(0);
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('default');
  const mockProducts = [{
    id: 1,
    name: "18K金钻石项链",
    description: "精致18K金镶嵌天然钻石，优雅奢华",
    price: 12800,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=500&h=500&fit=crop",
    material: "18K金",
    category: "项链"
  }, {
    id: 2,
    name: "珍珠耳环",
    description: "天然海水珍珠，温润典雅",
    price: 5800,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=500&fit=crop",
    material: "珍珠",
    category: "耳环"
  }
  // ... 更多商品数据
  ];
  const handleAddToCart = product => {
    setCartCount(prev => prev + 1);
  };
  const categories = ["全部", "项链", "戒指", "耳环", "手镯", "胸针"];
  const materials = ["全部", "18K金", "铂金", "银饰", "珍珠", "钻石", "翡翠"];
  return <div style={style} className="min-h-screen bg-gray-50 pb-20">
      <Header $w={$w} cartCount={cartCount} />
      
      <main className="container mx-auto px-4 py-6">
        {/* 筛选栏 */}
        <div className="bg-white rounded-xl p-4 mb-6 shadow-sm">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium">筛选：</span>
            </div>
            
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="排序" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="default">默认</SelectItem>
                <SelectItem value="price-asc">价格从低到高</SelectItem>
                <SelectItem value="price-desc">价格从高到低</SelectItem>
                <SelectItem value="newest">最新上架</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-24">
                <SelectValue placeholder="品类" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(cat => <SelectItem key={cat} value={cat}>{cat}</SelectItem>)}
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger className="w-24">
                <SelectValue placeholder="材质" />
              </SelectTrigger>
              <SelectContent>
                {materials.map(mat => <SelectItem key={mat} value={mat}>{mat}</SelectItem>)}
              </SelectContent>
            </Select>

            <div className="flex items-center space-x-2 ml-auto">
              <Button variant={viewMode === 'grid' ? 'default' : 'ghost'} size="icon" onClick={() => setViewMode('grid')}>
                <Grid className="w-4 h-4" />
              </Button>
              <Button variant={viewMode === 'list' ? 'default' : 'ghost'} size="icon" onClick={() => setViewMode('list')}>
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* 商品列表 */}
        <div className={viewMode === 'grid' ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" : "space-y-4"}>
          {mockProducts.map(product => <ProductCard key={product.id} product={product} $w={$w} onAddToCart={handleAddToCart} viewMode={viewMode} />)}
        </div>

        {/* 加载更多 */}
        <div className="text-center mt-8">
          <Button variant="outline" className="px-8">
            加载更多
          </Button>
        </div>
      </main>

      <TabBar $w={$w} activeTab="category" />
    </div>;
}