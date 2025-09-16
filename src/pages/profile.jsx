// @ts-ignore;
import React from 'react';
// @ts-ignore;
import { Button } from '@/components/ui';
// @ts-ignore;
import { CreditCard, Heart, Package, Settings, User, LogOut, MapPin, Phone, Mail } from 'lucide-react';

import { Header } from '@/components/Header';
import { TabBar } from '@/components/TabBar';
export default function Profile(props) {
  const {
    $w,
    style
  } = props;
  const user = $w.auth.currentUser;
  const menuItems = [{
    icon: Package,
    label: "我的订单",
    count: 3
  }, {
    icon: Heart,
    label: "我的收藏",
    count: 12
  }, {
    icon: CreditCard,
    label: "收货地址"
  }, {
    icon: Settings,
    label: "账户设置"
  }];
  const recentOrders = [{
    id: 1,
    name: "18K金钻石项链",
    status: "已完成",
    price: 12800,
    date: "2024-01-15"
  }, {
    id: 2,
    name: "珍珠耳环",
    status: "配送中",
    price: 5800,
    date: "2024-01-18"
  }];
  return <div style={style} className="min-h-screen bg-gray-50 pb-20">
      <Header $w={$w} />
      
      <main className="container mx-auto px-4 py-6">
        {/* 用户信息 */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gold-100 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-gold-600" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900">{user?.name || "用户"}</h2>
              <p className="text-gray-500">{user?.nickName || "完善您的个人信息"}</p>
            </div>
            <Button variant="outline" size="sm">
              编辑资料
            </Button>
          </div>
        </div>

        {/* 菜单项 */}
        <div className="bg-white rounded-xl shadow-sm mb-6">
          {menuItems.map((item, index) => {
          const Icon = item.icon;
          return <div key={index} className="flex items-center justify-between p-4 border-b border-gray-100 last:border-b-0 cursor-pointer hover:bg-gray-50" onClick={() => {}}>
                <div className="flex items-center space-x-3">
                  <Icon className="w-5 h-5 text-gold-600" />
                  <span className="text-gray-900">{item.label}</span>
                </div>
                <div className="flex items-center space-x-2">
                  {item.count && <span className="bg-gold-100 text-gold-600 px-2 py-1 rounded-full text-xs">
                      {item.count}
                    </span>}
                  <span className="text-gray-400">›</span>
                </div>
              </div>;
        })}
        </div>

        {/* 最近订单 */}
        <div className="bg-white rounded-xl shadow-sm mb-6">
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-900">最近订单</h3>
          </div>
          
          {recentOrders.map(order => <div key={order.id} className="p-4 border-b border-gray-100 last:border-b-0">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-gray-900">{order.name}</span>
                <span className={`px-2 py-1 rounded text-xs ${order.status === "已完成" ? "bg-green-100 text-green-600" : order.status === "配送中" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"}`}>
                  {order.status}
                </span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>¥{order.price}</span>
                <span>{order.date}</span>
              </div>
            </div>)}
        </div>

        {/* 联系信息 */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-gray-900 mb-4">联系信息</h3>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <Phone className="w-4 h-4 text-gold-600" />
              <span className="text-gray-600">138****1234</span>
            </div>
            <div className="flex items-center space-x-3">
              <Mail className="w-4 h-4 text-gold-600" />
              <span className="text-gray-600">user@example.com</span>
            </div>
            <div className="flex items-center space-x-3">
              <MapPin className="w-4 h-4 text-gold-600" />
              <span className="text-gray-600">北京市朝阳区</span>
            </div>
          </div>
        </div>

        {/* 退出登录 */}
        <div className="mt-6">
          <Button variant="outline" className="w-full text-red-600 border-red-200 hover:bg-red-50">
            <LogOut className="w-4 h-4 mr-2" />
            退出登录
          </Button>
        </div>
      </main>

      <TabBar $w={$w} activeTab="profile" />
    </div>;
}