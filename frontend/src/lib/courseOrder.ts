// Display order for courses on the home and courses pages. Courses not listed go last,
// newest first (the order the API returns them in).
const COURSE_ORDER = [
    "remote-pilot-certificate-rpc",
    "drone-assembly",
    "agriculture-drone-training",
    "instructor-viva-guidance-program",
    "fpv-drone-training",
    "school-workshops-and-drone-lab-setup",
];

export function sortCourses<T extends { slug: string }>(courses: T[]): T[] {
    const rank = (slug: string) => {
        const i = COURSE_ORDER.indexOf(slug);
        return i === -1 ? COURSE_ORDER.length : i;
    };
    return courses
        .map((course, index) => ({ course, index }))
        .sort((a, b) => rank(a.course.slug) - rank(b.course.slug) || a.index - b.index)
        .map(({ course }) => course);
}
