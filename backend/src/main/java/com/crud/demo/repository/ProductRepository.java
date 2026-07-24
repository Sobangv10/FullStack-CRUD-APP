package com.crud.demo.repository;

import com.crud.demo.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {
    // JpaRepository already gives us save, findAll, findById, deleteById, etc.
}
