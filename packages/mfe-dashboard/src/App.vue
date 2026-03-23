<template>
    <div>
        <h1>Dashboard MFE</h1>
        <nav>
            <RouterLink to="/dashboard">Overview</RouterLink>
            <RouterLink to="/dashboard/stats">Stats</RouterLink>
        </nav>
        <RouterView />
    </div>
</template>
