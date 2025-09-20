import Link from 'next/link';

const Header = () => {
    return (
        <header>
            <span><strong>Site name</strong></span>
            <nav>
                <Link href='/'>Home</Link>
                <Link href='/client'>Client</Link>
                <Link href='/about'>About</Link>
            </nav>
        </header>
    )
}

export default Header;