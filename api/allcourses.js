import { BASE_URL, getHeaders, USERS } from "./_config.js";

export default async function handler(req, res) {
  try {
    let allCourses = [];

    for (let i = 0; i < USERS.length; i++) {
      const user = USERS[i];
      if (!user.token || !user.userId) continue; // skip empty slots

      try {
        const headers = getHeaders(i);
        const url     = `${BASE_URL}/get/mycourseweb?userid=${user.userId}`;

        const response = await fetch(url, { method: "GET", headers });
        const data     = await response.json();

        const courses = (data.data || []).map((c) => ({
          id:        c.id,
          name:      c.course_name,
          thumbnail: c.course_thumbnail,
          expiry:    c.expiryDate,
          userIndex: i,
          userId:    user.userId,
        }));

        allCourses.push(...courses);
      } catch {
        console.warn(`[allcourses] User ${i} failed – skipping`);
      }
    }

    // dedupe by course id, keep first occurrence (lowest userIndex)
    const seen    = new Set();
    const unique  = allCourses.filter((c) => {
      if (seen.has(c.id)) return false;
      seen.add(c.id);
      return true;
    });

    res.status(200).json({ total: unique.length, courses: unique });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
