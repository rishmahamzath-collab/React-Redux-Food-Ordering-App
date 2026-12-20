import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

// Fetch recipes from the API, following the createAsyncThunk approach from class.
export const getAllFoods = createAsyncThunk(
  "Food/getAllFoods",
  async (_, { rejectWithValue }) => {
    try {
      const result = await axios.get("https://dummyjson.com/recipes?limit=50");
      // DummyJSON recipes do not include prices, so we add demo prices for this project.
      return result.data.recipes.map((food) => ({
        ...food,
        price: Number((6 + (food.id % 15) * 0.85).toFixed(2)),
      }));
    } catch (error) {
      return rejectWithValue("Unable to load food menu. Please try again.");
    }
  }
);

const foodSlice = createSlice({
  name: "Food",
  initialState: {
    loading: false,
    allFoods: [],
    dummyAllFoods: [],
    error: "",
    selectedCategory: "All",
  },
  reducers: {
    searchFood: (state, action) => {
      const searchText = action.payload.toLowerCase().trim();
      state.allFoods = state.dummyAllFoods.filter((food) => {
        const matchesSearch =
          food.name.toLowerCase().includes(searchText) ||
          food.cuisine?.toLowerCase().includes(searchText);
        const matchesCategory =
          state.selectedCategory === "All" ||
          food.mealType?.some(
            (type) => type.toLowerCase() === state.selectedCategory.toLowerCase()
          );
        return matchesSearch && matchesCategory;
      });
    },
    filterFood: (state, action) => {
      state.selectedCategory = action.payload;
      state.allFoods = state.dummyAllFoods.filter((food) => {
        const matchesCategory =
          action.payload === "All" ||
          food.mealType?.some(
            (type) => type.toLowerCase() === action.payload.toLowerCase()
          );
        return matchesCategory;
      });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAllFoods.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(getAllFoods.fulfilled, (state, action) => {
        state.loading = false;
        state.allFoods = action.payload;
        state.dummyAllFoods = action.payload;
        state.error = "";
      })
      .addCase(getAllFoods.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Food API request failed.";
      });
  },
});

export const { searchFood, filterFood } = foodSlice.actions;
export default foodSlice.reducer;
