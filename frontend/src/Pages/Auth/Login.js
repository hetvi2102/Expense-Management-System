
const handleSubmit = async (e) => {
  e.preventDefault();

  const { email, password } = values;

  if (!email || !password) {
    toast.error("Please enter email and password", toastOptions);
    return;
  }

  setLoading(true);

  try {
    const { data } = await axios.post(loginAPI, {
      email,
      password,
    });

    if (data.success === true) {
      localStorage.setItem("user", JSON.stringify(data.user));
      toast.success(data.message, toastOptions);
      navigate("/");
    } else {
      toast.error(data.message, toastOptions);
    }
  } catch (error) {
    console.error("Login Error:", error);
    toast.error(
      error.response?.data?.message || "Unable to connect to server",
      toastOptions
    );
  } finally {
    setLoading(false);
  }
};
