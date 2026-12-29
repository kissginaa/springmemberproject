package org.cloud.configuration;

import javax.sql.DataSource;

import org.apache.ibatis.session.SqlSessionFactory;
import org.mybatis.spring.SqlSessionFactoryBean;
import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.ApplicationContext;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;

import lombok.RequiredArgsConstructor;

@Configuration //스프링 부트가 환경설정 파일이라고 인식하고, 스프링 컨테이너에서 실행된 클래스 안의 메서드를 Bean에 올린다.
@RequiredArgsConstructor  //반드시 final이 붙은 필드에 생성자를주입한다.
@MapperScan(basePackages = "org.cloud.mapper")
public class DatabaseConfig {
	
	private final ApplicationContext applicationContext; // 스프링 컨테이너 , 클래스패스(resources폴더) 에 있는 XML파일의 위치를 가져오기 위한 목적으로 주입한다
	
	@Bean
	@ConfigurationProperties(prefix = "spring.datasource.hikari")
	public HikariConfig hikariConfig() {
		return new HikariConfig();
	}
	
	@Bean
	public DataSource dataSource() {
		return new HikariDataSource(hikariConfig());
	}
	
	@Bean
	public SqlSessionFactory sqlSessionFactory(DataSource dataSource) throws Exception {
		SqlSessionFactoryBean factoryBean = new SqlSessionFactoryBean();
		factoryBean.setDataSource(dataSource);
		factoryBean.setMapperLocations(applicationContext.getResources("classpath:/mapper/**/*.xml"));
		factoryBean.setTypeAliasesPackage("org.cloud.dto");
		factoryBean.setConfiguration(mybatisConfig());
		
		return factoryBean.getObject();
	}
	
	@Bean
	@ConfigurationProperties(prefix = "mybatis.configuration")
	public org.apache.ibatis.session.Configuration mybatisConfig() {
		return new org.apache.ibatis.session.Configuration();
	}
}
