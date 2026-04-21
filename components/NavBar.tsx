'use client'

import { cn } from '@/lib/utils'
import { Show, SignInButton, SignUpButton, UserButton, useUser } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navItems = [
    { label: "Library", href: "/" },
    { label: "Add New Book", href: "/books/new" },
]

const NavBar = () => {
    const pathname = usePathname();
    const { user } = useUser();
    return (
        <header className="w-full fixed z-50 bg-[var(--bg-primary)]">
            <div className='wrapper bg-height py-4 flex justify-between items-center'>
                <Link href='/' className='flex items-center gap-1 '>
                    <Image src='/assets/logo.png' alt='bookified' width={42} height={26} />
                    <span className='logo-text'>Bookified</span>
                </Link>
                <nav className='w-fit flex gap-8 items-center'>
                    {navItems.map(({ label, href }) => {
                        const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));
                        return (
                            <Link href={href} key={label} className={cn('nav-link-base', isActive ? 'nav-link-active' : 'text-black hover:opacity-70')}>
                                {label}
                            </Link>
                        )
                    })}
                    <Show when="signed-out">
                        <SignInButton />
                    </Show>
                    <Show when="signed-in">
                        <div className='nav-user-link'>
                            <UserButton />
                            {user?.firstName && (
                                <Link href='/subscriptions' className='nav-user-name'>
                                    {user.firstName}
                                </Link>
                            )}
                        </div>
                    </Show>
                </nav>
            </div>
        </header>
    )
}

export default NavBar