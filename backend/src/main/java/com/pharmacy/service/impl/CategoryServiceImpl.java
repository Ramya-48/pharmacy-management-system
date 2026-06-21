package com.pharmacy.service.impl;

import com.pharmacy.dto.CategoryRequest;
import com.pharmacy.dto.CategoryResponse;
import com.pharmacy.entity.Category;
import com.pharmacy.exception.DuplicateResourceException;
import com.pharmacy.exception.ResourceNotFoundException;
import com.pharmacy.repository.CategoryRepository;
import com.pharmacy.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {
    private final CategoryRepository categoryRepository;

    @Override
    public CategoryResponse create(CategoryRequest request) {
        if (categoryRepository.existsByCategoryNameIgnoreCase(request.getCategoryName())) {
            throw new DuplicateResourceException("Category already exists");
        }
        return map(categoryRepository.save(Category.builder()
                .categoryName(request.getCategoryName())
                .description(request.getDescription())
                .build()));
    }

    @Override
    public List<CategoryResponse> findAll() {
        return categoryRepository.findAll().stream().map(this::map).toList();
    }

    @Override
    public CategoryResponse findById(Long id) {
        return map(find(id));
    }

    @Override
    public CategoryResponse update(Long id, CategoryRequest request) {
        Category category = find(id);
        category.setCategoryName(request.getCategoryName());
        category.setDescription(request.getDescription());
        return map(categoryRepository.save(category));
    }

    @Override
    public void delete(Long id) {
        categoryRepository.delete(find(id));
    }

    private Category find(Long id) {
        return categoryRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Category not found"));
    }

    private CategoryResponse map(Category category) {
        return CategoryResponse.builder()
                .id(category.getId())
                .categoryName(category.getCategoryName())
                .description(category.getDescription())
                .build();
    }
}
