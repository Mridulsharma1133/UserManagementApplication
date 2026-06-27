import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home/Home';
import CreateUser from '../pages/CreateUser/CreateUser';
import EditUser from '../pages/EditUser/EditUser';
import UserDetails from '../pages/UserDetails/UserDetails';
import NotFound from '../pages/NotFound/NotFound';

/**
 * Application route definitions.
 */
const AppRoutes = ({ usersState }) => (
  <Routes>
    <Route path="/" element={<Home usersState={usersState} />} />
    <Route path="/create" element={<CreateUser usersState={usersState} />} />
    <Route path="/users/:id" element={<UserDetails usersState={usersState} />} />
    <Route path="/edit/:id" element={<EditUser usersState={usersState} />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
