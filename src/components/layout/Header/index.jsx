import React, { useState } from 'react';
import { Search, ShoppingCart, Menu, X, ChevronDown } from 'lucide-react';
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Badge } from '@/components/ui/badge';

export default function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        {
            name: 'Home',
            items: [
                { title: 'Homepage 1', href: '#', description: 'Modern landing page' },
                { title: 'Homepage 2', href: '#', description: 'Classic design' },
                { title: 'Homepage 3', href: '#', description: 'Minimal style' },
            ]
        },
        {
            name: 'Shop',
            items: [
                { title: 'All Products', href: '#', description: 'Browse everything' },
                { title: 'New Arrivals', href: '#', description: 'Latest items' },
                { title: 'Best Sellers', href: '#', description: 'Popular picks' },
                { title: 'Sale', href: '#', description: 'Special offers' },
            ]
        },
        {
            name: 'Product',
            items: [
                { title: 'Product Details', href: '#', description: 'View full details' },
                { title: 'Quick View', href: '#', description: 'Fast preview' },
                { title: 'Product Grid', href: '#', description: 'Browse layout' },
            ]
        },
        {
            name: 'Collections',
            items: [
                { title: 'Spring 2025', href: '#', description: 'New season' },
                { title: 'Handmade', href: '#', description: 'Artisan crafted' },
                { title: 'Vintage', href: '#', description: 'Classic pieces' },
                { title: 'Modern', href: '#', description: 'Contemporary design' },
            ]
        },
        {
            name: 'Blog',
            items: [
                { title: 'Latest Posts', href: 'blog', description: 'Recent articles' },
                { title: 'Categories', href: 'blog', description: 'Browse topics' },
                { title: 'Featured', href: 'blog', description: 'Editor picks' },
            ]
        },
        {
            name: 'Pages',
            items: [
                { title: 'About Us', href: '#', description: 'Our story' },
                { title: 'Contact', href: '#', description: 'Get in touch' },
                { title: 'FAQ', href: '#', description: 'Common questions' },
                { title: '404 Page', href: '#', description: 'Error page' },
            ]
        },
    ];

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-[1750px] mx-auto px-6 sm:px-8 lg:px-12">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                            Outstock<span className="text-xs align-top">™</span>
                        </h1>
                    </div>

                    {/* Desktop Navigation */}
                    <NavigationMenu className="hidden lg:flex">
                        <NavigationMenuList className="space-x-2">
                            {navItems.map((item) => (
                                <NavigationMenuItem key={item.name}>
                                    <NavigationMenuTrigger className="text-base font-medium text-gray-700 hover:text-gray-900 bg-transparent hover:bg-gray-50 h-10 px-4">
                                        {item.name}
                                    </NavigationMenuTrigger>
                                    <NavigationMenuContent>
                                        <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2">
                                            {item.items.map((subItem) => (
                                                <li key={subItem.title}>
                                                    <NavigationMenuLink asChild>
                                                        <a
                                                            href={subItem.href}
                                                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-gray-100 hover:text-gray-900 focus:bg-gray-100"
                                                        >
                                                            <div className="text-sm font-semibold leading-none text-gray-900">
                                                                {subItem.title}
                                                            </div>
                                                            <p className="line-clamp-2 text-sm leading-snug text-gray-600">
                                                                {subItem.description}
                                                            </p>
                                                        </a>
                                                    </NavigationMenuLink>
                                                </li>
                                            ))}
                                        </ul>
                                    </NavigationMenuContent>
                                </NavigationMenuItem>
                            ))}
                        </NavigationMenuList>
                    </NavigationMenu>

                    {/* Right Side Actions */}
                    <div className="flex items-center space-x-6">
                        {/* Search Button */}
                        <Button
                            variant="ghost"
                            className="hidden sm:flex items-center space-x-2 text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                        >
                            <Search className="w-5 h-5" />
                            <span className="text-base font-medium">Search</span>
                        </Button>

                        {/* Cart Button */}
                        <Button
                            variant="ghost"
                            className="flex items-center space-x-2 text-gray-700 hover:text-gray-900 hover:bg-gray-50 relative"
                        >
                            <div className="relative">
                                <ShoppingCart className="w-5 h-5" />
                                <Badge className="absolute -top-2 -right-4 h-5 min-w-5 flex items-center justify-center p-0 text-xs bg-gray-900 hover:bg-gray-900">
                                    0
                                </Badge>
                            </div>
                            <span className="hidden sm:inline text-base font-medium">Cart</span>
                        </Button>

                        {/* Mobile Menu */}
                        <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                            <SheetTrigger asChild className="lg:hidden">
                                <Button variant="ghost" size="icon" className="text-gray-700 hover:text-gray-900">
                                    <Menu className="w-6 h-6" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                                <nav className="flex flex-col space-y-4 mt-8">
                                    {navItems.map((item) => (
                                        <div key={item.name} className="space-y-2">
                                            <button className="flex items-center justify-between w-full text-left text-lg font-semibold text-gray-900 hover:text-gray-600 transition-colors">
                                                {item.name}
                                                <ChevronDown className="w-4 h-4" />
                                            </button>
                                            <div className="pl-4 space-y-2">
                                                {item.items.map((subItem) => (
                                                    <a
                                                        key={subItem.title}
                                                        href={subItem.href}
                                                        className="block text-sm text-gray-600 hover:text-gray-900 transition-colors py-1"
                                                    >
                                                        {subItem.title}
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    ))}

                                    {/* Mobile Search */}
                                    <Button variant="outline" className="w-full justify-start sm:hidden">
                                        <Search className="w-5 h-5 mr-2" />
                                        Search
                                    </Button>
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
        </header>
    );
}