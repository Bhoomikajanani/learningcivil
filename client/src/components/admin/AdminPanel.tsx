'use client';

import { useEffect, useMemo, useState } from 'react';
import { blogApi, courseApi, userApi } from '@/lib/api';
import type { Blog, Course, User } from '@/lib/types';

const courseTemplate: {
  title: string;
  category: string;
  level: Course['level'];
  shortDescription: string;
  description: string;
  thumbnail: string;
  duration: string;
  amount: number;
  discountedAmount: number;
  instructorName: string;
  instructorTitle: string;
  instructorBio: string;
  instructorImage: string;
  featured: boolean;
} = {
  title: '',
  category: 'Product Design',
  level: 'Beginner',
  shortDescription: '',
  description: '',
  thumbnail: '',
  duration: '',
  amount: 0,
  discountedAmount: 0,
  instructorName: '',
  instructorTitle: '',
  instructorBio: '',
  instructorImage: '',
  featured: false
};

const blogTemplate = {
  title: '',
  excerpt: '',
  content: '',
  coverImage: '',
  category: 'Design',
  tags: ''
};

const categoryOptions = ['Architecture', 'Interior Design', 'UI/UX', 'Product Design', 'Software', 'Business', 'Civil Engineering'];
const blogCategoryOptions = ['Design', 'Career', 'Technology', 'Architecture', 'Student Stories'];

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState<'courses' | 'users' | 'blogs'>('courses');
  const [courses, setCourses] = useState<Course[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const [courseForm, setCourseForm] = useState(courseTemplate);
  const [editingCourseId, setEditingCourseId] = useState<string | null>(null);

  const [blogForm, setBlogForm] = useState(blogTemplate);
  const [editingBlogId, setEditingBlogId] = useState<string | null>(null);

  const summary = useMemo(
    () => ({
      courses: courses.length,
      users: users.length,
      blogs: blogs.length
    }),
    [blogs.length, courses.length, users.length]
  );

  const loadAll = async () => {
    try {
      setLoading(true);
      const [courseRes, userRes, blogRes] = await Promise.all([courseApi.list(), userApi.list(), blogApi.list()]);
      setCourses(courseRes.data || []);
      setUsers(userRes.data || []);
      setBlogs(blogRes.data || []);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to fetch admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleCourseSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage('');

    const payload = {
      title: courseForm.title,
      category: courseForm.category,
      level: courseForm.level,
      shortDescription: courseForm.shortDescription,
      description: courseForm.description,
      thumbnail: courseForm.thumbnail,
      duration: courseForm.duration,
      pricing: {
        currency: 'USD',
        amount: Number(courseForm.amount),
        discountedAmount: Number(courseForm.discountedAmount) || undefined
      },
      instructor: {
        name: courseForm.instructorName,
        title: courseForm.instructorTitle,
        bio: courseForm.instructorBio,
        image: courseForm.instructorImage
      },
      modules: [],
      skills: [],
      featured: courseForm.featured,
      published: true
    };

    try {
      if (editingCourseId) {
        await courseApi.update(editingCourseId, payload);
        setMessage('Course updated successfully');
      } else {
        await courseApi.create(payload);
        setMessage('Course created successfully');
      }
      setCourseForm(courseTemplate);
      setEditingCourseId(null);
      await loadAll();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to save course');
    }
  };

  const editCourse = (course: Course) => {
    setEditingCourseId(course._id);
    setCourseForm({
      title: course.title,
      category: course.category,
      level: course.level,
      shortDescription: course.shortDescription,
      description: course.description,
      thumbnail: course.thumbnail,
      duration: course.duration,
      amount: course.pricing.amount,
      discountedAmount: course.pricing.discountedAmount || 0,
      instructorName: course.instructor.name,
      instructorTitle: course.instructor.title,
      instructorBio: course.instructor.bio,
      instructorImage: course.instructor.image,
      featured: course.featured
    });
  };

  const removeCourse = async (id: string) => {
    try {
      await courseApi.remove(id);
      setMessage('Course deleted successfully');
      await loadAll();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to delete course');
    }
  };

  const handleBlogSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage('');

    const payload = {
      title: blogForm.title,
      excerpt: blogForm.excerpt,
      content: blogForm.content,
      coverImage: blogForm.coverImage,
      category: blogForm.category,
      tags: blogForm.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
      published: true
    };

    try {
      if (editingBlogId) {
        await blogApi.update(editingBlogId, payload);
        setMessage('Blog updated successfully');
      } else {
        await blogApi.create(payload);
        setMessage('Blog created successfully');
      }
      setBlogForm(blogTemplate);
      setEditingBlogId(null);
      await loadAll();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to save blog');
    }
  };

  const editBlog = (blog: Blog) => {
    setEditingBlogId(blog._id);
    setBlogForm({
      title: blog.title,
      excerpt: blog.excerpt,
      content: blog.content,
      coverImage: blog.coverImage,
      category: blog.category,
      tags: blog.tags.join(', ')
    });
  };

  const removeBlog = async (id: string) => {
    try {
      await blogApi.remove(id);
      setMessage('Blog deleted successfully');
      await loadAll();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to delete blog');
    }
  };

  const updateRole = async (id: string, role: 'student' | 'admin') => {
    try {
      await userApi.updateRole(id, role);
      setMessage('User role updated');
      await loadAll();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to update role');
    }
  };

  const removeUser = async (id: string) => {
    try {
      await userApi.remove(id);
      setMessage('User deleted successfully');
      await loadAll();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to delete user');
    }
  };

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Courses" value={summary.courses} />
        <StatCard label="Users" value={summary.users} />
        <StatCard label="Blog Posts" value={summary.blogs} />
      </div>

      <div className="flex flex-wrap gap-2">
        {(['courses', 'users', 'blogs'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
              activeTab === tab
                ? 'bg-primary text-background'
                : 'border border-border/70 bg-card/70 text-foreground/70 hover:bg-muted'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {message ? <p className="rounded-xl border border-border/70 bg-card/70 px-4 py-2 text-sm">{message}</p> : null}
      {loading ? <p className="text-sm text-foreground/70">Loading admin data...</p> : null}

      {activeTab === 'courses' ? (
        <section className="space-y-6">
          <form onSubmit={handleCourseSubmit} className="grid gap-3 rounded-2xl border border-border/70 bg-card/70 p-5 shadow-glass">
            <h3 className="text-lg font-semibold">{editingCourseId ? 'Edit Course' : 'Add New Course'}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextInput label="Title" value={courseForm.title} onChange={(value) => setCourseForm((s) => ({ ...s, title: value }))} required />
              <SelectInput
                label="Category"
                value={courseForm.category}
                options={categoryOptions}
                onChange={(value) => setCourseForm((s) => ({ ...s, category: value }))}
              />
              <SelectInput
                label="Level"
                value={courseForm.level}
                options={['Beginner', 'Intermediate', 'Advanced']}
                onChange={(value) => setCourseForm((s) => ({ ...s, level: value as Course['level'] }))}
              />
              <TextInput
                label="Duration"
                value={courseForm.duration}
                onChange={(value) => setCourseForm((s) => ({ ...s, duration: value }))}
                required
              />
              <TextInput
                label="Thumbnail URL"
                value={courseForm.thumbnail}
                onChange={(value) => setCourseForm((s) => ({ ...s, thumbnail: value }))}
                required
              />
              <TextInput
                label="Price (USD)"
                value={String(courseForm.amount)}
                onChange={(value) => setCourseForm((s) => ({ ...s, amount: Number(value) || 0 }))}
                required
              />
              <TextInput
                label="Discounted Price (optional)"
                value={String(courseForm.discountedAmount)}
                onChange={(value) => setCourseForm((s) => ({ ...s, discountedAmount: Number(value) || 0 }))}
              />
              <TextInput
                label="Instructor Name"
                value={courseForm.instructorName}
                onChange={(value) => setCourseForm((s) => ({ ...s, instructorName: value }))}
                required
              />
              <TextInput
                label="Instructor Title"
                value={courseForm.instructorTitle}
                onChange={(value) => setCourseForm((s) => ({ ...s, instructorTitle: value }))}
                required
              />
              <TextInput
                label="Instructor Image URL"
                value={courseForm.instructorImage}
                onChange={(value) => setCourseForm((s) => ({ ...s, instructorImage: value }))}
                required
              />
            </div>
            <TextAreaInput
              label="Short Description"
              value={courseForm.shortDescription}
              onChange={(value) => setCourseForm((s) => ({ ...s, shortDescription: value }))}
              required
            />
            <TextAreaInput
              label="Full Description"
              value={courseForm.description}
              onChange={(value) => setCourseForm((s) => ({ ...s, description: value }))}
              required
            />
            <TextAreaInput
              label="Instructor Bio"
              value={courseForm.instructorBio}
              onChange={(value) => setCourseForm((s) => ({ ...s, instructorBio: value }))}
              required
            />
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={courseForm.featured}
                onChange={(event) => setCourseForm((s) => ({ ...s, featured: event.target.checked }))}
              />
              Mark as featured program
            </label>
            <div className="flex gap-2">
              <button type="submit" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-background">
                {editingCourseId ? 'Update Course' : 'Create Course'}
              </button>
              {editingCourseId ? (
                <button
                  type="button"
                  onClick={() => {
                    setEditingCourseId(null);
                    setCourseForm(courseTemplate);
                  }}
                  className="rounded-full border border-border px-4 py-2 text-sm"
                >
                  Cancel
                </button>
              ) : null}
            </div>
          </form>

          <div className="space-y-3">
            {courses.map((course) => (
              <div key={course._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/70 bg-card/65 p-4">
                <div>
                  <p className="font-semibold">{course.title}</p>
                  <p className="text-xs text-foreground/65">{course.category} · {course.level}</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => editCourse(course)} className="rounded-full border border-border px-3 py-1 text-xs">
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => removeCourse(course._id)}
                    className="rounded-full border border-red-400 px-3 py-1 text-xs text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {activeTab === 'users' ? (
        <section className="space-y-3">
          {users.map((user) => (
            <div key={user._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/70 bg-card/65 p-4">
              <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-xs text-foreground/65">{user.email}</p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={user.role}
                  onChange={(event) => updateRole(user._id, event.target.value as 'student' | 'admin')}
                  className="rounded-full border border-border/70 bg-background/70 px-3 py-1 text-xs"
                >
                  <option value="student">student</option>
                  <option value="admin">admin</option>
                </select>
                <button
                  type="button"
                  onClick={() => removeUser(user._id)}
                  className="rounded-full border border-red-400 px-3 py-1 text-xs text-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </section>
      ) : null}

      {activeTab === 'blogs' ? (
        <section className="space-y-6">
          <form onSubmit={handleBlogSubmit} className="grid gap-3 rounded-2xl border border-border/70 bg-card/70 p-5 shadow-glass">
            <h3 className="text-lg font-semibold">{editingBlogId ? 'Edit Blog Post' : 'Add Blog Post'}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextInput label="Title" value={blogForm.title} onChange={(value) => setBlogForm((s) => ({ ...s, title: value }))} required />
              <SelectInput
                label="Category"
                value={blogForm.category}
                options={blogCategoryOptions}
                onChange={(value) => setBlogForm((s) => ({ ...s, category: value }))}
              />
              <TextInput
                label="Cover Image URL"
                value={blogForm.coverImage}
                onChange={(value) => setBlogForm((s) => ({ ...s, coverImage: value }))}
                required
              />
              <TextInput
                label="Tags (comma separated)"
                value={blogForm.tags}
                onChange={(value) => setBlogForm((s) => ({ ...s, tags: value }))}
              />
            </div>
            <TextAreaInput label="Excerpt" value={blogForm.excerpt} onChange={(value) => setBlogForm((s) => ({ ...s, excerpt: value }))} required />
            <TextAreaInput
              label="Content"
              value={blogForm.content}
              onChange={(value) => setBlogForm((s) => ({ ...s, content: value }))}
              required
              rows={6}
            />
            <div className="flex gap-2">
              <button type="submit" className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-background">
                {editingBlogId ? 'Update Blog' : 'Create Blog'}
              </button>
              {editingBlogId ? (
                <button
                  type="button"
                  onClick={() => {
                    setEditingBlogId(null);
                    setBlogForm(blogTemplate);
                  }}
                  className="rounded-full border border-border px-4 py-2 text-sm"
                >
                  Cancel
                </button>
              ) : null}
            </div>
          </form>

          <div className="space-y-3">
            {blogs.map((blog) => (
              <div key={blog._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/70 bg-card/65 p-4">
                <div>
                  <p className="font-semibold">{blog.title}</p>
                  <p className="text-xs text-foreground/65">{blog.category}</p>
                </div>
                <div className="flex gap-2">
                  <button type="button" onClick={() => editBlog(blog)} className="rounded-full border border-border px-3 py-1 text-xs">
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => removeBlog(blog._id)}
                    className="rounded-full border border-red-400 px-3 py-1 text-xs text-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-border/70 bg-card/70 p-5 shadow-glass">
      <p className="text-sm text-foreground/65">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}

function TextInput({
  label,
  value,
  onChange,
  required = false
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
}) {
  return (
    <label className="grid gap-1 text-sm">
      <span>{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        className="rounded-xl border border-border/70 bg-background/70 px-3 py-2 text-sm outline-none transition focus:border-primary"
      />
    </label>
  );
}

function SelectInput({
  label,
  value,
  options,
  onChange
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="grid gap-1 text-sm">
      <span>{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-xl border border-border/70 bg-background/70 px-3 py-2 text-sm outline-none transition focus:border-primary"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

function TextAreaInput({
  label,
  value,
  onChange,
  required = false,
  rows = 3
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  required?: boolean;
  rows?: number;
}) {
  return (
    <label className="grid gap-1 text-sm">
      <span>{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        className="rounded-xl border border-border/70 bg-background/70 px-3 py-2 text-sm outline-none transition focus:border-primary"
      />
    </label>
  );
}

