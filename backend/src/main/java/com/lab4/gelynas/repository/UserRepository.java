package com.lab4.gelynas.repository;

import com.lab4.gelynas.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
//import org.springframework.stereotype.Repository;

import java.util.Optional;

//@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /*
    * @Query("SELECT u FROM User u where u.username = :username")
    * Optional<User> findByUsername(@Param("username") String username);
    *
    * */
    Optional<User> findByUsername(String username);

    /*
     * @Query("SELECT CASE WHEN COUNT(u) > 0 THEN true ELSE false END FROM User u where u.username = :username")
     * boolean existsByUsername(@Param("username") String username);
     *
     * */
    boolean existsByUsername(String username);

}
