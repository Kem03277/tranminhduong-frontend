"use client";
import Loading from "@/components/common/loading";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { isEmpty, validatePage } from "@/utils/validators";
import { getPageById, updatePage } from "@/services/pageService";

const EditForm = () => {
  const { id } = useParams();
  const router = useRouter();
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [formData, setFormData] = useState({
    title: "",
    alias: "",
    content: "",
    status: 1,
    trash: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getPageById(id);
        setFormData({
          title: data.title || data.page_name || data.name || "",
          alias: data.alias || "",
          content: data.content || "",
          status: data.status ?? 1,
          trash: data.trash ?? 0,
        });
      } catch (e) {
        setErrors({ message: e.data?.error || "Có lỗi xảy ra" });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = value;
    if (type === "checkbox") {
      newValue = checked ? 1 : 0;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validateErrors = validatePage(formData);
    setErrors(validateErrors);
    if (!isEmpty(validateErrors)) return;

    try {
      setLoading(true);
      await updatePage(id, formData);
      setSuccess("Cập nhật trang thành công");
      setTimeout(() => {
        router.push("/admin/pages");
      }, 1000);
    } catch (e) {
      setErrors({ message: e.data?.error || "Có lỗi xảy ra" });
    } finally {
      setLoading(false);
    }
  };

  if (loading && !formData.title) return <Loading />;

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800">Cập nhật trang id = {id}</h2>
      {success && <p className="text-green-500">{success}</p>}
      {errors.message && <p className="text-red-500">{errors.message}</p>}

      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-700">Tên trang:</label>
        {errors.title && <p className="text-red-500">{errors.title}</p>}
        <input
          type="text"
          name="title"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
          placeholder="Nhập tên trang"
          value={formData.title}
          onChange={handleChange}
        />
      </div>


      <div className="space-y-2">
        <label className="block text-sm font-medium text-slate-700">Nội dung:</label>
        {errors.content && <p className="text-red-500">{errors.content}</p>}
        <textarea
          name="content"
          rows="5"
          className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
          placeholder="Nhập nội dung trang"
          value={formData.content}
          onChange={handleChange}
        />
      </div>

      <div className="flex space-x-4">
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Đang cập nhật..." : "Cập nhật trang"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/pages")}
          className="px-6 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition"
        >
          Hủy
        </button>
      </div>
    </form>
  );
};

export default EditForm;
