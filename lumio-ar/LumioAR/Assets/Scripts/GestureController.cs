using UnityEngine;

public class GestureController : MonoBehaviour
{
    private float rotationSpeed = 0.2f;
    private float scaleSpeed = 0.005f;

    void Update()
    {
        // Rotate
        if (Input.touchCount == 1)
        {
            Touch touch = Input.GetTouch(0);

            if (touch.phase == TouchPhase.Moved)
            {
                transform.Rotate(
                    0,
                    -touch.deltaPosition.x * rotationSpeed,
                    0,
                    Space.World
                );
            }
        }

        // Pinch Zoom
        if (Input.touchCount == 2)
        {
            Touch touch0 = Input.GetTouch(0);
            Touch touch1 = Input.GetTouch(1);

            Vector2 touch0PrevPos =
                touch0.position - touch0.deltaPosition;

            Vector2 touch1PrevPos =
                touch1.position - touch1.deltaPosition;

            float prevMagnitude =
                (touch0PrevPos - touch1PrevPos).magnitude;

            float currentMagnitude =
                (touch0.position - touch1.position).magnitude;

            float difference =
                currentMagnitude - prevMagnitude;

            float newScale =
                Mathf.Clamp(
                    transform.localScale.x +
                    difference * scaleSpeed,
                    0.05f,
                    2f
                );

            transform.localScale =
                Vector3.one * newScale;
        }
    }
}