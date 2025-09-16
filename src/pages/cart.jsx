// @ts-ignore;
import React, { useState } from 'react';
// @ts-ignore;
import { useToast, Button } from '@/components/ui';
// @ts-ignore;
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

import { Header } from '@/components/Header';
import { TabBar } from '@/components/TabBar';
export default function Cart(props) {
  const {
    $w,
    style
  } = props;
  const {
    toast
  } = useToast();
  const [cartItems, setCartItems] = useState([{
    id: 1,
    name: "18K金钻石项链",
    price: 12800,
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=300&h=300&fit=crop",
    quantity: 1,
    selected: true
  }, {
    id: 2,
    name: "珍珠耳环",
    price: 5800,
    image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300&h=300&fit=crop",
    quantity: 2,
    selected: true
  }]);
  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    setCartItems(items => items.map(item => item.id === id ? {
      ...item,
      quantity: newQuantity
    } : item));
  };
  const removeItem = id => {
    setCartItems(items => items.filter(item => item.id !== id));
    toast({
      title: "移除成功",
      description: "商品已从购物车移除"
    });
  };
  const toggleSelect = id => {
    setCartItems(items => items.map(item => item.id === id ? {
      ...item,
      selected: !item.selected
    } : item));
  };
  const selectAll = selected => {
    setCartItems(items => items.map(item => ({
      ...item,
      selected
    })));
  };
  const selectedItems = cartItems.filter(item => item.selected);
  const totalAmount = selectedItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = selectedItems.reduce((sum, item) => sum + item.quantity, 0);
  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      toast({
        title: "请选择商品",
        description: "请至少选择一件商品进行结算",
        variant: "destructive"
      });
      return;
    }
    $w.utils.navigateTo({
      pageId: 'checkout',
      params: {}
    });
  };
  return <div style={style} className="min-h-screen bg-gray-50 pb-20">
      <Header $w={$w} cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} />
      
      <main className="container mx-auto px-4 py-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">购物车</h1>

        {cartItems.length === 0 ? <div className="text-center py-12">
            <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 mb-4">购物车还是空的</p>
            <Button onClick={() => $w.utils.navigateTo({
          pageId: 'home',
          params: {}
        })}>
              去逛逛
            </Button>
          </div> : <>
            {/* 购物车列表 */}
            <div className="bg-white rounded-xl shadow-sm mb-6">
              <div className="p-4 border-b border-gray-100">
                <label className="flex items-center">
                  <input type="checkbox" checked={cartItems.every(item => item.selected)} onChange={e => selectAll(e.target.checked)} className="rounded text-gold-600 focus:ring-gold-600" />
                  <span className="ml-2 text-sm font-medium">全选</span>
                </label>
              </div>

              {cartItems.map(item => <div key={item.id} className="p-4 border-b border-gray-100 last:border-b-0">
                  <div className="flex items-center space-x-4">
                    <input type="checkbox" checked={item.selected} onChange={() => toggleSelect(item.id)} className="rounded text-gold-600 focus:ring-gold-600" />
                    
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                    
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 mb-1">{item.name}</h3>
                      <p className="text-gold-600 font-bold">¥{item.price}</p>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="icon" onClick={() => updateQuantity(item.id, item.quantity - 1)} className="h-8 w-8">
                        <Minus className="w-3 h-3" />
                      </Button>
                      
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      
                      <Button variant="ghost" size="icon" onClick={() => updateQuantity(item.id, item.quantity + 1)} className="h-8 w-8">
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    
                    <Button variant="ghost" size="icon" onClick={() => removeItem(item.id)} className="text-gray-400 hover:text-red-500">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>)}
            </div>

            {/* 结算栏 */}
            <div className="bg-white rounded-xl shadow-sm p-4 sticky bottom-20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600">合计:</p>
                  <p className="text-2xl font-bold text-gold-600">¥{totalAmount}</p>
                  <p className="text-sm text-gray-500">已选 {totalItems} 件商品</p>
                </div>
                
                <Button onClick={handleCheckout} className="bg-gold-600 hover:bg-gold-700 px-8 py-3" disabled={selectedItems.length === 0}>
                  去结算
                </Button>
              </div>
            </div>
          </>}
      </main>

      <TabBar $w={$w} activeTab="cart" />
    </div>;
}