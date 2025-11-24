<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!doctype html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <title>Dashboard</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="<%= request.getContextPath() %>/css/style.css?v=<%= request.getSession().getCreationTime() %>">
</head>
<body>
    <header class="app-header">
        <div class="container nav">
            <div class="brand">Planning Intelligent</div>
            <nav class="nav-links">
                <a href="<%= request.getContextPath() %>/index.jsp">Accueil</a>
                <a href="<%= request.getContextPath() %>/dashboard.jsp">Dashboard</a>
                <a href="<%= request.getContextPath() %>/planning.jsp">Planning</a>
                <a href="<%= request.getContextPath() %>/activites.jsp">Activités</a>
                <a class="btn btn-sm" href="<%= request.getContextPath() %>/login.jsp">Connexion</a>
            </nav>
        </div>
    </header>

    <main class="container">
        <div class="space-between" style="margin-bottom:12px">
            <h1>Tableau de bord</h1>
            <a class="btn" href="<%= request.getContextPath() %>/planning.jsp">Voir mon planning</a>
        </div>

        <div class="grid cols-3">
            <div class="panel"><div class="panel-body"><h2>Activités</h2><p class="muted">Gérez vos tâches et catégories.</p><a class="btn secondary" href="<%= request.getContextPath() %>/activites.jsp">Ouvrir</a></div></div>
            <div class="panel"><div class="panel-body"><h2>Planning</h2><p class="muted">Visualisez votre agenda.</p><a class="btn secondary" href="<%= request.getContextPath() %>/planning.jsp">Ouvrir</a></div></div>
            <div class="panel"><div class="panel-body"><h2>Statistiques</h2><p class="muted">Aperçu de vos performances.</p><a class="btn secondary" href="#">Bientôt</a></div></div>
        </div>
    </main>

    <footer class="app-footer">Dashboard — vue synthétique de votre activité</footer>
</body>
</html>