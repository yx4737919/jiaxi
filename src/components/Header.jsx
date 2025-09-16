// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Search, ShoppingCart, User } from 'lucide-react';
// @ts-ignore;
import { Input, Button, Badge } from '@/components/ui';

export function Header({
  $w,
  cartCount = 0
}) {
  return <header className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <h1 className="text-2xl font-bold text-gold-600">Jewelry Palace</h1>
            <nav className="hidden md:flex space-x-6">
              <button onClick={() => $w.utils.navigateTo({
              pageId: 'home',
              params: {}
            })} className="text-gray-700 hover:text-gold-600 transition-colors">
                首页
              </button>
              <button onClick={() => $w.utils.navigateTo({
              pageId: 'category',
              params: {}
            })} className="text-gray-700 hover:text-gold-600 transition-colors">
                分类
              </button>
              <button className="text-gray-700 hover:text-gold-600 transition-colors">
                新品
              </button>
            </nav>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input placeholder="搜索珠宝..." className="pl-10 pr-4 py-2 w-64" />
            </div>
            
            <Button variant="ghost" size="icon" onClick={() => $w.utils.navigateTo({
            pageId: 'cart',
            params: {}
          })} className="relative">
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 py-0 min-w-0 h-5">
                  {cartCount}
                </Badge>}
            </Button>
            
            <Button variant="ghost" size="icon" onClick={() => $w.utils.navigateTo({
            pageId: 'profile',
            params: {}
          })}>
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>;
}