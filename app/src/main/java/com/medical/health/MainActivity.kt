package com.medical.health

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private val MedicalBlue = Color(0xFF3978F6)
private val MedicalBackground = Color(0xFFF6F8FC)

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContent {
            MaterialTheme(
                colorScheme = lightColorScheme(
                    primary = MedicalBlue,
                    background = MedicalBackground,
                    surface = Color.White
                )
            ) {
                MedicalHealthApp()
            }
        }
    }
}

@Composable
fun MedicalHealthApp() {
    Surface(
        modifier = Modifier
            .fillMaxSize()
            .background(MedicalBackground),
        color = MedicalBackground
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(24.dp),
            verticalArrangement = Arrangement.Center,
            horizontalAlignment = Alignment.Start
        ) {
            Text(
                text = "MEDICAL HEALTH",
                color = MedicalBlue,
                fontSize = 13.sp,
                fontWeight = FontWeight.Bold,
                letterSpacing = 1.5.sp
            )
            Spacer(modifier = Modifier.height(16.dp))
            Text(
                text = "Your health,\nour priority.",
                fontSize = 34.sp,
                lineHeight = 40.sp,
                fontWeight = FontWeight.Bold,
                color = Color(0xFF17233C)
            )
            Spacer(modifier = Modifier.height(12.dp))
            Text(
                text = "Android project is ready. The next step is to recreate the Figma screens and add app functionality.",
                fontSize = 16.sp,
                lineHeight = 24.sp,
                color = Color(0xFF667085)
            )
            Spacer(modifier = Modifier.height(28.dp))
            Button(
                onClick = { },
                shape = RoundedCornerShape(14.dp),
                colors = ButtonDefaults.buttonColors(containerColor = MedicalBlue)
            ) {
                Text("Project started")
            }
        }
    }
}
