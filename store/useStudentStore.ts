import { create } from "zustand";
import { persist } from "zustand/middleware";

type Review = {
  session: number;
  feedback: string;
  date: string;
};

type Student = {
  id: string;
  name: string;
  age: number;
  contact: string;
  sessionsCompleted: number;
  reviews: Review[];
};

type Store = {
  students: Student[];

  // 🔍 Search
  search: string;
  setSearch: (value: string) => void;

  // 🔽 Sort & Filter
  sortBy: string;
  filterBy: string;
  setSortBy: (value: string) => void;
  setFilterBy: (value: string) => void;

  // CRUD
  addStudent: (student: Student) => void;
  updateStudent: (id: string, updated: Partial<Student>) => void;
  deleteStudent: (id: string) => void;

  // Reviews
  addReview: (studentId: string, review: Review) => void;
};

export const useStudentStore = create<Store>()(
  persist(
    (set) => ({
      students: [
        {
          id: "1",
          name: "Rahul Sharma",
          age: 14,
          contact: "9876543210",
          sessionsCompleted: 3,
          reviews: [],
        },
        {
          id: "2",
          name: "Aarav Mehta",
          age: 15,
          contact: "9876543211",
          sessionsCompleted: 6,
          reviews: [],
        },
      ],

      // 🔍 Search
      search: "",
      setSearch: (value) => set({ search: value }),

      // 🔽 Sort & Filter
      sortBy: "name",
      filterBy: "all",
      setSortBy: (value) => set({ sortBy: value }),
      setFilterBy: (value) => set({ filterBy: value }),

      // ➕ Add Student
      addStudent: (student) =>
        set((state) => ({
          students: [
            ...state.students,
            { ...student, reviews: [], sessionsCompleted: 0 },
          ],
        })),

      // ✏️ Update Student
      updateStudent: (id, updated) =>
        set((state) => ({
          students: state.students.map((s) =>
            s.id === id ? { ...s, ...updated } : s
          ),
        })),

      // 🗑 Delete Student
      deleteStudent: (id) =>
        set((state) => ({
          students: state.students.filter((s) => s.id !== id),
        })),

      // ➕ Add Review
      addReview: (studentId, review) =>
        set((state) => ({
          students: state.students.map((student) =>
            student.id === studentId
              ? {
                  ...student,
                  reviews: [...student.reviews, review],
                  sessionsCompleted: Math.max(
                    student.sessionsCompleted,
                    review.session
                  ),
                }
              : student
          ),
        })),
    }),
    {
      name: "clc-student-storage",
    }
  )
);