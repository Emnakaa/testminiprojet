<%@ page language="java" contentType="text/html; charset=UTF-8" pageEncoding="UTF-8"%>
<!doctype html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1"/>
    <title>Connexion</title>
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

    <main class="container" style="max-width:560px">
        <div class="panel">
            <div class="panel-body">
                <h1>Connexion</h1>
                <form class="form" action="/auth" method="post">
                    <div class="form-row">
                        <label for="email">Email</label>
                        <input id="email" type="email" name="email" placeholder="vous@exemple.com" required />
                    </div>
                    <div class="form-row">
                        <label for="password">Mot de passe</label>
                        <input id="password" type="password" name="password" placeholder="••••••••" required />
                    </div>
                    <div class="form-actions">
                        <button class="btn" type="submit">Se connecter</button>
                        <a class="btn ghost" href="index.jsp">Retour</a>
                    </div>
                </form>
            </div>
        </div>
    </main>

    <footer class="app-footer">Besoin d'aide ? Contactez l'administrateur.</footer>
</body>
</html>