import { Sidebar } from '../../Component/Sidebar/Sidebar';
import './Home.css';

const Home = ({sidebar}) => {
   return (
    <>
      <Sidebar sidebar={sidebar}/>
    </>
  );
};

export default Home;
