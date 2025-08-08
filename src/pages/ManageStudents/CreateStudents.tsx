import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, Form, Input, message } from "antd";
import axios from "axios";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router";
import { QUERY_KEY } from "../../common/constants/querykey";

const CreateStudents = () => {
  const { control, handleSubmit, setValue, reset } = useForm();
  const { id } = useParams();
  const nav = useNavigate();
  const query = useQueryClient();
  const getDetailStudent = useQuery({
    queryKey: [QUERY_KEY.STUDENTS.ROOT, id],
    queryFn: async () => {
      const { data } = await axios.get(`http://localhost:3000/products/${id}`);
      if (data) {
        reset(data);
      }
      return data;
    },
    enabled: !!id,
  });
  const createStudents = useMutation({
    mutationFn: async (body) => {
      const { data } = await axios.post("http://localhost:3000/products", body);
      return data;
    },
    onSuccess: (response) => {
      query.invalidateQueries({
        queryKey: [QUERY_KEY.STUDENTS.ROOT],
      });
    },
    onError: (err) => {
      console.log("Đã nhảy vào onerrỏ");
    },
  });
  const updateStudent = useMutation({
    mutationFn: async ({ id, body }: any) => {
      const { data } = await axios.put(
        `http://localhost:3000/products/${id}`,
        body
      );
      return data;
    },
    onSuccess: () => {
      query.invalidateQueries({
        queryKey: [QUERY_KEY.STUDENTS.ROOT]
      })
      nav("/");
    },
    onError: () => alert("Co loi"),
  });
  const onSubmit = (values: any) => {
    console.log(values);
    if (!id) {
      createStudents.mutate(values, {
        onSuccess: () => {
          nav("/");
        },
      });
    }
    updateStudent.mutate({ id, body: values });
  };

  return (
    <div>
      <Form
        onFinish={handleSubmit(onSubmit)}
        name="basic"
        labelCol={{ span: 8 }}
        wrapperCol={{ span: 16 }}
        style={{ maxWidth: 600 }}
        initialValues={{ remember: true }}
        autoComplete="off"
      >
        <Form.Item label="Nhập tên học sinh">
          <Controller
            name="name"
            control={control}
            render={({ field }) => <Input {...field} placeholder="Nhập tên" />}
          />
        </Form.Item>

        <Form.Item label="Nhập lớp học">
          <Controller
            name="class"
            control={control}
            render={({ field }) => (
              <Input {...field} placeholder="Nhập Class" />
            )}
          />
        </Form.Item>

        <Form.Item label={null}>
          <Button type="primary" htmlType="submit">
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
};

export default CreateStudents;
