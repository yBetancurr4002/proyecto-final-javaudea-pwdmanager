package pwdManager.db;

import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;
import java.io.InputStream;
import java.sql.Connection;
import java.sql.SQLException;
import java.util.Properties;

public class DatabasePool {
    private static HikariDataSource dataSource;
    static {
        try {
            // Leer configuración desde hikari.properties
            Properties props = new Properties();
            InputStream input = DatabasePool.class.getClassLoader().getResourceAsStream("hikari.properties");
            if (input == null) {
                throw new RuntimeException("No se encontró hikari.properties en el classpath.");
            }
            props.load(input);
            HikariConfig config = new HikariConfig(props);
            dataSource = new HikariDataSource(config);
            System.out.println("✅ Pool de conexiones iniciado: " + config.getPoolName());
        } catch (Exception e) {
            throw new RuntimeException("Error al iniciar el pool de conexiones: " + e.getMessage(), e);
        }
    }
    // Constructor privado: nadie puede instanciar esta clase
    private DatabasePool() {}

public static Connection getConnection() throws SQLException {
        return dataSource.getConnection();
    }
    /**
     * Cierra el pool al apagar la aplicación.
     * Se llama desde el ServletContextListener.
     */
    public static void close() {
        if (dataSource != null && !dataSource.isClosed()) {
            dataSource.close();
            System.out.println("🔒 Pool de conexiones cerrado.");
        }
    }
}
