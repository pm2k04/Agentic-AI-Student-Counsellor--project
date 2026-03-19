import React, { useEffect, useState } from "react";
import API from "../api";

function Courses() {

          const [courses, setCourses] = useState([]);

          useEffect(() => {
                    loadCourses();
          }, []);

          const loadCourses = async () => {

                    const res = await API.get("/courses");

                    setCourses(res.data);
          };

          const handlePayment = async (id) => {

                    const res = await API.post(`/create-checkout/${id}`);

                    window.location.href = res.data.checkout_url;
          };

          return (

                    <div>

                              <h3>Courses</h3>

                              <div className="course-grid">

                                        {courses.map(course => (

                                                  <div key={course.id} className="course-card">

                                                            <h4>{course.name}</h4>

                                                            <p>Fees: ₹{course.fees}</p>

                                                            <p>Duration: {course.duration}</p>

                                                            <p>{course.career_path}</p>

                                                            <button
                                                                      className="pay-btn"
                                                                      onClick={() => handlePayment(course.id)}
                                                            >
                                                                      Enroll Now
                                                            </button>

                                                  </div>

                                        ))}

                              </div>

                    </div>

          );

}

export default Courses;
