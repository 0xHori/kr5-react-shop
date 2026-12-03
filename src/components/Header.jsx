import { AppBar, Badge, Button, Toolbar } from '@mui/material';
import { NavLink } from 'react-router-dom';

export default function Header({ addedCount }) {
  return <AppBar position="static" color="inherit" elevation={0} className="site-header">
    <Toolbar disableGutters className="shell header-inner">
      <NavLink className="brand" to="/" aria-label="VinylShop — главная">VinylShop</NavLink>
      <nav className="navigation" aria-label="Основная навигация">
        <Button component={NavLink} end to="/">Главная</Button>
        <Button component={NavLink} to="/catalog">Каталог</Button>
        <Button component={NavLink} to="/cart" aria-label={`Корзина: ${addedCount}`}>
          <Badge color="primary" badgeContent={addedCount} sx={{ pr: 1 }}>Корзина</Badge>
        </Button>
        <Button component={NavLink} to="/order">Заявка</Button>
      </nav>
    </Toolbar>
  </AppBar>;
}
