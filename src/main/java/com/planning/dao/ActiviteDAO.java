package com.planning.dao;

import com.planning.model.Activite;
import java.util.List;

public interface ActiviteDAO {
    Activite findById(int id);
    List<Activite> findAllByUser(int userId);
    void save(Activite activite);
    void update(Activite activite);
    void delete(int id);
}