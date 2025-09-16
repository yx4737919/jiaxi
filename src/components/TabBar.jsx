// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Home, Grid, ShoppingCart, User, Star } from 'lucide-react';
// @ts-ignore;
import { Button } from '@/components/ui';

export function TabBar({
  $w,
  activeTab
}) {
  const tabs = [{
    id: 'home',
    icon: Home,
    label: '首页'
  }, {
    id: 'category',
    icon: Grid,
    label: '分类'
  }, {
    id: 'cart',
    icon: ShoppingCart,
    label: '购物车'
  }, {
    id: 'favorite',
    icon: Star,
    label: '收藏'
  }, {
    id: 'profile',
    icon: User,
    label: '我的'
  }];
  const handleTabClick = tabId => {
    $w.utils.navigateTo({
      pageId: tabId,
      params: {}
    });
  };
  return <nav className="bg-white border-t border-gray-200 fixed bottom-0 left-0 right-0 z-50">
      <div className="flex justify-around py-3">
        {tabs.map(tab => {
        const Icon = tab.icon;
        return <Button key={tab.id} variant="ghost" className={`flex flex-col items-center space-y-1 px-4 py-2 ${activeTab === tab.id ? 'text-gold-600' : 'text-gray-500'}`} onClick={() => handleTabClick(tab.id)}>
              <Icon className="w-5 h-5" />
              <span className="text-xs">{tab.label}</span>
            </Button>;
      })}
      </div>
    </nav>;
}