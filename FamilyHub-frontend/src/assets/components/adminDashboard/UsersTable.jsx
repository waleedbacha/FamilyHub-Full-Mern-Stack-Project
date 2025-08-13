import React from "react";
import { Button, Form, Image } from "react-bootstrap";
import { toast } from "react-toastify";

const UsersTable = ({
  users,
  usersLoading,
  usersError,
  editUserId,
  editedUser,
  setEditedUser,
  setEditUserId,
  handleSaveUser,
  handleCancelEdit,
  handleDeleteUser,
  handleEditUser,
  handleImageChange, // <-- make sure this is passed from parent
}) => {
  return (
    <div className="col-md-12">
      <div className="card shadow-sm" style={{ backgroundColor: "#f0f4f8" }}>
        <div className="card-body">
          <table className="table table-bordered table-striped table-hover align-middle mt-3">
            <thead className="table-primary">
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {usersLoading ? (
                <tr>
                  <td colSpan="7">Loading...</td>
                </tr>
              ) : usersError ? (
                <tr>
                  <td colSpan="7" className="text-danger">
                    {usersError}
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan="7">No users found.</td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user._id}>
                    {/* IMAGE COLUMN */}
                    <td>
                      {editUserId === user._id ? (
                        <>
                          <Form.Control
                            type="file"
                            name="image"
                            accept="image/*"
                            onChange={handleImageChange}
                          />
                          {editedUser.image && (
                            <Image
                              src={editedUser.image}
                              alt="Preview"
                              thumbnail
                              width="60"
                              height="60"
                              className="mt-1"
                            />
                          )}
                        </>
                      ) : user.imageUrl ? (
                        <img
                          src={`http://localhost:3000${user.imageUrl}`}
                          alt={user.name || "User"}
                          style={{
                            width: "60px",
                            height: "60px",
                            objectFit: "cover",
                          }}
                        />
                      ) : (
                        "No Image"
                      )}
                    </td>

                    {/* NAME COLUMN */}
                    <td>
                      {editUserId === user._id ? (
                        <input
                          type="text"
                          value={editedUser.name || ""}
                          className="form-control"
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              name: e.target.value,
                            })
                          }
                        />
                      ) : (
                        user.name || "-"
                      )}
                    </td>

                    {/* EMAIL COLUMN */}
                    <td>
                      {editUserId === user._id ? (
                        <input
                          type="email"
                          value={editedUser.email || ""}
                          className="form-control"
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              email: e.target.value,
                            })
                          }
                        />
                      ) : (
                        user.email || "-"
                      )}
                    </td>

                    {/* PHONE COLUMN */}
                    <td>
                      {editUserId === user._id ? (
                        <input
                          type="number"
                          value={editedUser.phone_number || ""}
                          className="form-control"
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              phone_number: e.target.value,
                            })
                          }
                        />
                      ) : (
                        user.phone_number || "-"
                      )}
                    </td>

                    {/* ADDRESS COLUMN */}
                    <td>
                      {editUserId === user._id ? (
                        <input
                          type="string"
                          value={editedUser.address || ""}
                          className="form-control"
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              address: e.target.value,
                            })
                          }
                        />
                      ) : (
                        user.address || "-"
                      )}
                    </td>

                    {/* ROLE COLUMN */}
                    <td>
                      {editUserId === user._id ? (
                        <select
                          className="form-select"
                          value={editedUser.role || "user"}
                          onChange={(e) =>
                            setEditedUser({
                              ...editedUser,
                              role: e.target.value,
                            })
                          }
                        >
                          <option value="user">User</option>
                          <option value="admin">Admin</option>
                        </select>
                      ) : (
                        user.role || "-"
                      )}
                    </td>

                    {/* ACTIONS */}
                    <td>
                      {editUserId === user._id ? (
                        <>
                          <button
                            className="btn btn-sm btn-success me-2"
                            onClick={() => handleSaveUser(user._id)}
                          >
                            Save
                          </button>
                          <button
                            className="btn btn-sm btn-secondary"
                            onClick={handleCancelEdit}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="btn btn-sm btn-outline-primary me-2"
                            onClick={() => handleEditUser(user)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleDeleteUser(user._id)}
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UsersTable;
