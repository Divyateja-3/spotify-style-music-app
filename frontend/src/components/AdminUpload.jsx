export default function AdminUpload() {
  const upload = async (e) => {
    const file = e.target.files[0]
    const formData = new FormData()
    formData.append("file", file)

    await fetch("http://127.0.0.1:5000/api/admin/upload", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
      body: formData
    })

    alert("Song uploaded")
  }

  return (
    <div className="p-6">
      <h3 className="text-lg mb-2">Admin Upload</h3>
      <input type="file" onChange={upload} />
    </div>
  )
}
