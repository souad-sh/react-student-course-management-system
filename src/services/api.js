export async function getCourses() {
  try {
    const response = await fetch("/src/data/courses.json");

    if (!response.ok) {
      throw new Error("Failed to fetch courses");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.log("Courses API Error:", error);
    return [];
  }
}
export async function getStudents() {
  try {
    const response = await fetch("/src/data/students.json");

    if (!response.ok) {
      throw new Error("Failed to fetch students");
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.log("Students API Error:", error);
    return [];
  }
}