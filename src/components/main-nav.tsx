"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const navItems = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "The Rebbe's Message", href: "/the-rebbes-message" },
  { name: "Sources", href: "/#sources" },
  { name: "FAQ", href: "/#faq" },
  { name: "Ask a question", href: "/#questionnaire" },
];

export function MainNav({ isDark }: { isDark: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = React.useState(false);
  const pendingSection = React.useRef<string | null>(null);
  const productImage = PlaceHolderImages.find(p => p.id === 'product-image-new-1');

  const handleLinkClick = () => {
    setOpen(false);
  };
  
  const isCheckoutPage = pathname === '/checkout';

  const desktopNavItems = navItems.filter(item => item.href !== '/');
  
  if (isCheckoutPage) {
    return null; // Don't show nav items on checkout page for a focused experience
  }


  return (
    <>
      <nav className="hidden xl:flex items-center space-x-2 text-sm font-medium">
        {desktopNavItems.map((item) => (
          <Button key={item.name} variant="ghost" asChild className={cn(
            'transition-colors font-semibold',
            isDark ? 'text-white/80 hover:text-white' : 'text-muted-foreground hover:text-foreground',
            ((pathname === item.href || (pathname === '/' && item.href.startsWith('/#'))) && !isDark) && 'text-foreground',
            ((pathname === item.href || (pathname === '/' && item.href.startsWith('/#'))) && isDark) && 'text-white'
          )}>
            <Link
              href={item.href}
            >
              {item.name}
            </Link>
          </Button>
        ))}
      </nav>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" className="xl:hidden" size="icon">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Open Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent
          side="left"
          className="bg-background text-foreground"
          onCloseAutoFocus={(event) => {
            // Wait for the sheet's scroll lock to release before positioning the section.
            const id = pendingSection.current;
            pendingSection.current = null;
            if (!id) return;
            event.preventDefault();
            requestAnimationFrame(() => {
              const section = document.getElementById(id);
              section?.focus({ preventScroll: true });
              section?.scrollIntoView();
            });
          }}
        >
          <SheetHeader>
            <SheetTitle className="sr-only">Menu</SheetTitle>
          </SheetHeader>
          <Link href="/" className="flex items-center space-x-2 mb-8" onClick={handleLinkClick}>
             {productImage && (
                <Image
                  src={productImage.imageUrl}
                  alt="Chatzi Shekel coin"
                  width={24}
                  height={24}
                  className="h-6 w-6"
                />
             )}
            <span className="font-headline text-2xl font-bold text-primary">Chatzi Shekel</span>
          </Link>
          <div className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                scroll={!(pathname === '/' && item.href.startsWith('/#'))}
                onClick={() => {
                  if (pathname === '/' && item.href.startsWith('/#')) {
                    pendingSection.current = item.href.slice(2);
                  }
                  handleLinkClick();
                }}
                className={cn('text-lg font-medium rounded-md px-3 py-2 transition-colors hover:bg-primary/10',
                  (pathname === item.href || (pathname ==='/' && item.href === '/')) ? 'bg-accent text-accent-foreground' : ''
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
