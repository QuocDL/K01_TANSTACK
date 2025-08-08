import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Link } from "react-router";
import { QUERY_KEY } from "../../common/constants/querykey";

type IStudents ={
    id: string;
    name: string;
    class: string;
}

const ManageStudents = () => {
  const listStudents = useQuery({
    queryKey: [QUERY_KEY.STUDENTS.ROOT],
    queryFn: async()=>{
        const {data} = await axios.get(`http://localhost:3000/products`)
        return data
    },
  })
  return <div>
    <div >
    <h1>Quản lý học sinh</h1>
    <Link to="/create">Tạo mới sinh viên</Link>
    </div>
    {listStudents.isLoading ? <div>loading...</div> :
        listStudents.data.map((item: IStudents, indext: number)=>(
            <div key={indext} style={{display: 'flex', alignItems: 'center', gap:15}}>
                <h3>{item.name}</h3>
                <p>{item?.class || 'Chưa có lớp'}</p>
                <Link to={`/update/${item.id}`}>Cập nhật</Link>
            </div>
        ))
    }
  </div>;
};

export default ManageStudents;
