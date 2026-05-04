"use client";

import { useEffect, useState } from "react";
import { 
  ShoppingCart, 
  DollarSign, 
  Users, 
  Package,
  TrendingUp,
  ArrowUpRight,
  Loader2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getDashboardStats, DashboardStats } from "@/services/dashboardService";
import { getProducts } from "@/services/productService";

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [productCount, setProductCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [statsData, productsData] = await Promise.all([
          getDashboardStats(),
          getProducts()
        ]);
        setStats(statsData);
        setProductCount(productsData.length);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const statCards = [
    {
      title: "Total Revenue",
      value: stats ? `NPR ${stats.totalRevenue.toLocaleString()}` : "NPR 0",
      icon: DollarSign,
      color: "text-green-600",
      bg: "bg-green-100"
    },
    {
      title: "Total Orders",
      value: stats?.totalOrders || 0,
      icon: ShoppingCart,
      color: "text-blue-600",
      bg: "bg-blue-100"
    },
    {
      title: "Customers",
      value: stats?.totalCustomers || 0,
      icon: Users,
      color: "text-purple-600",
      bg: "bg-purple-100"
    },
    {
      title: "Products",
      value: productCount,
      icon: Package,
      color: "text-orange-600",
      bg: "bg-orange-100"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500 mt-1">
            Welcome back! Here's what's happening with your store today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => window.location.reload()}>
            Refresh Data
          </Button>
          <Button size="sm">
            Download Report
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, idx) => (
          <Card key={idx} className="border-none shadow-sm">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-slate-500">
                {stat.title}
              </CardTitle>
              <div className={`${stat.bg} p-2 rounded-xl`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-slate-900">{loading ? <Loader2 className="h-4 w-4 animate-spin" /> : stat.value}</div>
              <p className="text-xs flex items-center mt-2">
                <TrendingUp className="h-3 w-3 mr-1 text-green-500" />
                <span className="text-green-500 font-medium">+12.5%</span> 
                <span className="ml-1 text-slate-400">from last month</span>
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="col-span-4 border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-slate-900">Recent Orders</CardTitle>
            <Button variant="ghost" size="sm" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50">View all</Button>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-slate-300" />
              </div>
            ) : !stats || stats.recentOrders.length === 0 ? (
              <div className="text-center py-12 text-slate-400 bg-slate-50 rounded-lg border-2 border-dashed border-slate-100">
                No orders yet. Start selling to see data here!
              </div>
            ) : (
              <div className="space-y-6">
                {stats.recentOrders.map((order) => (
                  <div key={order._id} className="flex items-center group">
                    <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-500 transition-colors">
                      <Users size={18} />
                    </div>
                    <div className="ml-4 space-y-1 flex-1">
                      <p className="text-sm font-semibold text-slate-900 leading-none">{order.customerPhone}</p>
                      <div className="flex items-center gap-2">
                         <span className="text-xs text-slate-500">
                           {order.products.length} {order.products.length === 1 ? 'item' : 'items'}
                         </span>
                         <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                         <Badge variant="outline" className={`text-[10px] h-4 px-1.5 font-normal ${
                           order.status === 'pending' ? 'bg-yellow-50 text-yellow-700 border-yellow-100' :
                           order.status === 'confirmed' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                           order.status === 'delivered' ? 'bg-green-50 text-green-700 border-green-100' :
                           'bg-slate-50 text-slate-700 border-slate-100'
                         }`}>
                           {order.status}
                         </Badge>
                      </div>
                    </div>
                    <div className="ml-auto text-sm font-bold text-slate-900">+NPR {order.totalAmount.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
        
        <Card className="col-span-3 border-none shadow-sm bg-slate-900 text-white">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Store Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">WhatsApp Bot</span>
                  <span className="text-sm font-medium">Automatic Replies</span>
                </div>
                <Badge className="bg-green-500/10 text-green-400 border-green-500/20 hover:bg-green-500/10">Active</Badge>
              </div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Inventory</span>
                  <span className="text-sm font-medium">Sync Status</span>
                </div>
                <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 hover:bg-blue-500/10">Healthy</Badge>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Latest Interaction</span>
                  <span className="text-sm font-medium">Customer activity</span>
                </div>
                <span className="text-sm text-slate-400">
                  {stats && stats.recentOrders.length > 0 ? "Just now" : "Never"}
                </span>
              </div>
              <div className="pt-4">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white border-none shadow-lg shadow-blue-900/20" variant="default">
                  Launch Marketing Campaign <ArrowUpRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
